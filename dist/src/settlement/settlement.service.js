"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var SettlementService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettlementService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
let SettlementService = SettlementService_1 = class SettlementService {
    prisma;
    notificationsService;
    logger = new common_1.Logger(SettlementService_1.name);
    constructor(prisma, notificationsService) {
        this.prisma = prisma;
        this.notificationsService = notificationsService;
    }
    async recordCashCollection(riderId, dto) {
        const order = await this.prisma.order.findUnique({ where: { id: dto.orderId } });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        if (order.paymentMethod !== 'COD')
            throw new common_1.BadRequestException('Order is not COD');
        if (order.status !== 'DELIVERED')
            throw new common_1.BadRequestException('Order must be DELIVERED before recording cash');
        if (order.riderId !== riderId)
            throw new common_1.BadRequestException('You are not the assigned rider for this order');
        const existing = await this.prisma.cashCollection.findUnique({ where: { orderId: dto.orderId } });
        if (existing)
            throw new common_1.BadRequestException('Cash collection already recorded for this order');
        return this.prisma.cashCollection.create({
            data: {
                orderId: dto.orderId,
                riderId,
                amountCollected: dto.amountCollected,
                notes: dto.notes,
                status: 'COLLECTED',
            },
        });
    }
    async getRiderCashSummary(riderId) {
        const [collected, submitted] = await Promise.all([
            this.prisma.cashCollection.findMany({
                where: { riderId, status: 'COLLECTED' },
                include: { order: { select: { orderNumber: true, totalAmount: true } } },
            }),
            this.prisma.cashCollection.aggregate({
                _sum: { amountCollected: true },
                where: { riderId, status: { in: ['COLLECTED'] } },
            }),
        ]);
        return {
            pendingCollections: collected,
            totalOutstanding: submitted._sum.amountCollected || 0,
        };
    }
    async submitRiderDeposit(riderId, dto) {
        const collections = await this.prisma.cashCollection.findMany({
            where: { id: { in: dto.collectionIds }, riderId, status: 'COLLECTED' },
        });
        if (collections.length !== dto.collectionIds.length) {
            throw new common_1.BadRequestException('Some collections are invalid or already submitted');
        }
        const calculatedTotal = collections.reduce((sum, c) => sum + c.amountCollected, 0);
        if (Math.abs(calculatedTotal - dto.totalAmount) > 0.01) {
            throw new common_1.BadRequestException(`Amount mismatch: Expected ₹${calculatedTotal.toFixed(2)}, got ₹${dto.totalAmount}`);
        }
        const deposit = await this.prisma.riderDeposit.create({
            data: {
                riderId,
                totalAmount: dto.totalAmount,
                receiptImageUrl: dto.receiptImageUrl,
                status: 'PENDING',
            },
        });
        await this.prisma.cashCollection.updateMany({
            where: { id: { in: dto.collectionIds } },
            data: { status: 'SUBMITTED', riderDepositId: deposit.id },
        });
        this.logger.log(`Rider ${riderId} submitted deposit of ₹${dto.totalAmount} (ID: ${deposit.id})`);
        return deposit;
    }
    async getPendingDeposits() {
        return this.prisma.riderDeposit.findMany({
            where: { status: 'PENDING' },
            include: {
                rider: { select: { firstName: true, lastName: true, phone: true } },
                collections: { include: { order: { select: { orderNumber: true, totalAmount: true } } } },
            },
            orderBy: { depositDate: 'asc' },
        });
    }
    async verifyDeposit(depositId, adminId, dto) {
        const deposit = await this.prisma.riderDeposit.findUnique({ where: { id: depositId } });
        if (!deposit)
            throw new common_1.NotFoundException('Deposit not found');
        if (deposit.status !== 'PENDING')
            throw new common_1.BadRequestException('Deposit is not in PENDING status');
        if (dto.status === 'REJECTED' && !dto.rejectionReason) {
            throw new common_1.BadRequestException('Rejection reason is required when rejecting a deposit');
        }
        const newCollectionStatus = dto.status === 'VERIFIED' ? 'VERIFIED' : 'COLLECTED';
        await this.prisma.cashCollection.updateMany({
            where: { riderDepositId: depositId },
            data: {
                status: dto.status === 'VERIFIED' ? 'VERIFIED' : 'COLLECTED',
                riderDepositId: dto.status === 'REJECTED' ? null : undefined,
            },
        });
        const updatedDeposit = await this.prisma.riderDeposit.update({
            where: { id: depositId },
            data: {
                status: dto.status,
                verifiedById: adminId,
                verifiedAt: dto.status === 'VERIFIED' ? new Date() : null,
                rejectionReason: dto.rejectionReason,
            },
        });
        const message = dto.status === 'VERIFIED'
            ? `Your cash deposit of ₹${deposit.totalAmount} has been verified.`
            : `Your cash deposit was rejected. Reason: ${dto.rejectionReason}`;
        await this.notificationsService.sendInAppNotification(deposit.riderId, `Deposit ${dto.status}`, message, 'SYSTEM');
        return updatedDeposit;
    }
    async createShopSettlement(adminId, dto) {
        const commissionPct = dto.commissionPercent ?? 5;
        const periodStart = new Date(dto.periodStart);
        const periodEnd = new Date(dto.periodEnd);
        const settlement = await this.prisma.$transaction(async (tx) => {
            const orders = await tx.order.findMany({
                where: {
                    shopId: dto.shopId,
                    status: 'DELIVERED',
                    createdAt: { gte: periodStart, lte: periodEnd },
                    settlementItem: null,
                },
            });
            if (orders.length === 0) {
                throw new common_1.BadRequestException('No unsettled delivered orders found for this period');
            }
            const totalOrderAmount = orders.reduce((sum, o) => sum + o.totalAmount, 0);
            const totalDeliveryFees = orders.reduce((sum, o) => sum + o.deliveryFee, 0);
            const platformCommission = (totalOrderAmount * commissionPct) / 100;
            const netSettlementAmt = totalOrderAmount - platformCommission - totalDeliveryFees;
            const newSettlement = await tx.shopSettlement.create({
                data: {
                    shopId: dto.shopId,
                    settledById: adminId,
                    totalOrderAmount,
                    platformCommission,
                    deliveryFeeTotal: totalDeliveryFees,
                    netSettlementAmt,
                    periodStart,
                    periodEnd,
                    status: 'PENDING',
                    items: {
                        create: orders.map(order => ({
                            orderId: order.id,
                            orderAmount: order.totalAmount,
                            commission: (order.totalAmount * commissionPct) / 100,
                            deliveryFee: order.deliveryFee,
                            netAmount: order.totalAmount - (order.totalAmount * commissionPct) / 100 - order.deliveryFee,
                        })),
                    },
                },
                include: { items: true, shop: { select: { ownerId: true, name: true } } },
            });
            return newSettlement;
        }, {
            isolationLevel: 'Serializable',
        });
        this.logger.log(`Settlement created for Shop ${dto.shopId}: ₹${settlement.netSettlementAmt.toFixed(2)} net (ID: ${settlement.id})`);
        await this.notificationsService.sendInAppNotification(settlement.shop.ownerId, 'New Settlement Generated', `A settlement of ₹${settlement.netSettlementAmt.toFixed(2)} has been generated for ${settlement.shop.name}.`, 'SYSTEM');
        return settlement;
    }
    async markSettlementPaid(settlementId, dto) {
        const settlement = await this.prisma.shopSettlement.findUnique({ where: { id: settlementId } });
        if (!settlement)
            throw new common_1.NotFoundException('Settlement not found');
        if (settlement.status === 'COMPLETED')
            throw new common_1.BadRequestException('Settlement already paid');
        const updatedSettlement = await this.prisma.shopSettlement.update({
            where: { id: settlementId },
            data: { status: 'COMPLETED', paymentReference: dto.paymentReference, settledAt: new Date() },
            include: { shop: { select: { ownerId: true, name: true } } },
        });
        await this.notificationsService.sendInAppNotification(updatedSettlement.shop.ownerId, 'Settlement Paid', `Your settlement of ₹${updatedSettlement.netSettlementAmt.toFixed(2)} has been paid. Ref: ${dto.paymentReference}`, 'SYSTEM');
        return updatedSettlement;
    }
    async getSettlements(shopId, status, page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const where = {};
        if (shopId)
            where.shopId = shopId;
        if (status)
            where.status = status;
        const [data, total] = await Promise.all([
            this.prisma.shopSettlement.findMany({
                where, skip, take: limit,
                include: {
                    shop: { select: { id: true, name: true, city: true } },
                    settledBy: { select: { firstName: true, email: true } },
                    _count: { select: { items: true } },
                },
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.shopSettlement.count({ where }),
        ]);
        return { data, total, page, limit };
    }
    async getSettlementReport(startDate, endDate) {
        const [totalSettled, pendingSettlements, totalCommissionEarned] = await Promise.all([
            this.prisma.shopSettlement.aggregate({
                _sum: { netSettlementAmt: true, platformCommission: true },
                where: { status: 'COMPLETED', createdAt: { gte: startDate, lte: endDate } },
            }),
            this.prisma.shopSettlement.count({ where: { status: 'PENDING' } }),
            this.prisma.shopSettlement.aggregate({
                _sum: { platformCommission: true },
                where: { createdAt: { gte: startDate, lte: endDate } },
            }),
        ]);
        return {
            totalSettledToShops: totalSettled._sum.netSettlementAmt || 0,
            totalCommissionEarned: totalCommissionEarned._sum.platformCommission || 0,
            pendingSettlements,
        };
    }
};
exports.SettlementService = SettlementService;
exports.SettlementService = SettlementService = SettlementService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService])
], SettlementService);
//# sourceMappingURL=settlement.service.js.map