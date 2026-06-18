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
var CommissionService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommissionService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
let CommissionService = CommissionService_1 = class CommissionService {
    prisma;
    notificationsService;
    logger = new common_1.Logger(CommissionService_1.name);
    constructor(prisma, notificationsService) {
        this.prisma = prisma;
        this.notificationsService = notificationsService;
    }
    async createRule(dto) {
        const rule = await this.prisma.commissionRule.create({ data: dto });
        if (dto.scope === 'GLOBAL') {
            this.logger.log(`A new GLOBAL commission rule was created: ${dto.name}`);
        }
        else if (dto.scope === 'SHOP' && dto.shopId) {
            const shop = await this.prisma.shop.findUnique({ where: { id: dto.shopId }, select: { ownerId: true } });
            if (shop) {
                await this.notificationsService.sendInAppNotification(shop.ownerId, 'Custom Commission Rule Applied', `A new custom commission rule (${dto.commissionPercent}%) has been applied to your shop.`, 'SYSTEM');
            }
        }
        return rule;
    }
    async getAllRules() {
        return this.prisma.commissionRule.findMany({
            where: { isActive: true },
            orderBy: [{ scope: 'asc' }, { createdAt: 'desc' }],
        });
    }
    async updateRule(id, data) {
        const rule = await this.prisma.commissionRule.findUnique({ where: { id } });
        if (!rule)
            throw new common_1.NotFoundException('Commission rule not found');
        return this.prisma.commissionRule.update({ where: { id }, data });
    }
    async toggleRule(id, isActive) {
        return this.prisma.commissionRule.update({ where: { id }, data: { isActive } });
    }
    async resolveRule(shopId, citySlug, categoryId) {
        let rule = await this.prisma.commissionRule.findFirst({
            where: { scope: 'SHOP', shopId, isActive: true },
        });
        if (rule)
            return rule;
        if (citySlug) {
            rule = await this.prisma.commissionRule.findFirst({
                where: { scope: 'CITY', citySlug, isActive: true },
            });
            if (rule)
                return rule;
        }
        if (categoryId) {
            rule = await this.prisma.commissionRule.findFirst({
                where: { scope: 'CATEGORY', categoryId, isActive: true },
            });
            if (rule)
                return rule;
        }
        rule = await this.prisma.commissionRule.findFirst({
            where: { scope: 'GLOBAL', isActive: true },
            orderBy: { createdAt: 'asc' },
        });
        if (!rule)
            throw new common_1.BadRequestException('No active commission rule found. Please configure a GLOBAL rule first.');
        return rule;
    }
    async calculateAndRecord(dto) {
        const existing = await this.prisma.commission.findUnique({ where: { orderId: dto.orderId } });
        if (existing)
            return existing;
        const shop = await this.prisma.shop.findUnique({ where: { id: dto.shopId } });
        if (!shop)
            throw new common_1.NotFoundException('Shop not found');
        const rule = dto.ruleId
            ? await this.prisma.commissionRule.findUnique({ where: { id: dto.ruleId } })
            : await this.resolveRule(dto.shopId, shop.city);
        if (!rule)
            throw new common_1.NotFoundException('Commission rule not found');
        const commissionAmt = (dto.orderAmount * rule.commissionPercent) / 100;
        const platformFee = (dto.orderAmount * rule.platformFeePercent) / 100;
        const deliveryFee = rule.deliveryFeeFixed;
        const netShopPayable = dto.orderAmount - commissionAmt - deliveryFee;
        const result = await this.prisma.$transaction(async (tx) => {
            const commission = await tx.commission.create({
                data: {
                    orderId: dto.orderId,
                    shopId: dto.shopId,
                    ruleId: rule.id,
                    orderAmount: dto.orderAmount,
                    commissionAmt,
                    deliveryFee,
                    platformFee,
                    netShopPayable,
                },
            });
            await tx.revenueLedger.createMany({
                data: [
                    {
                        entryType: 'ORDER_COMMISSION',
                        referenceId: dto.orderId,
                        referenceType: 'ORDER',
                        amount: commissionAmt,
                        description: `${rule.commissionPercent}% commission on order ${dto.orderId}`,
                        shopId: dto.shopId,
                        citySlug: shop.city,
                    },
                    {
                        entryType: 'DELIVERY_FEE',
                        referenceId: dto.orderId,
                        referenceType: 'ORDER',
                        amount: deliveryFee,
                        description: `Delivery fee for order ${dto.orderId}`,
                        shopId: dto.shopId,
                        citySlug: shop.city,
                    },
                    {
                        entryType: 'PLATFORM_FEE',
                        referenceId: dto.orderId,
                        referenceType: 'ORDER',
                        amount: platformFee,
                        description: `Platform fee (${rule.platformFeePercent}%) for order ${dto.orderId}`,
                        shopId: dto.shopId,
                        citySlug: shop.city,
                    },
                ],
            });
            return commission;
        }, {
            isolationLevel: 'Serializable',
        });
        this.logger.log(`Commission recorded: Order ${dto.orderId} → Commission ₹${commissionAmt.toFixed(2)}, Net to Shop ₹${netShopPayable.toFixed(2)}`);
        return result;
    }
    async recordAdRevenue(adId, shopId, days, type, citySlug) {
        const rule = await this.resolveRule(shopId, citySlug);
        const rate = type === 'SHOP' ? rule.featuredShopDailyRate : rule.featuredProductDailyRate;
        const amount = rate * days;
        await this.prisma.revenueLedger.create({
            data: {
                entryType: 'AD_REVENUE',
                referenceId: adId,
                referenceType: 'ADVERTISEMENT',
                amount,
                description: `Featured ${type} ad revenue — ${days} days @ ₹${rate}/day`,
                shopId,
                citySlug,
            },
        });
        return { adId, amount, days, ratePerDay: rate };
    }
    async getRevenueSummary(startDate, endDate, citySlug) {
        const where = { createdAt: { gte: startDate, lte: endDate } };
        if (citySlug)
            where.citySlug = citySlug;
        const [byType, totalPlatformRevenue, unsettledCommissions] = await Promise.all([
            this.prisma.revenueLedger.groupBy({
                by: ['entryType'],
                _sum: { amount: true },
                _count: { id: true },
                where,
                orderBy: { _sum: { amount: 'desc' } },
            }),
            this.prisma.revenueLedger.aggregate({
                _sum: { amount: true },
                where,
            }),
            this.prisma.commission.aggregate({
                _sum: { commissionAmt: true, deliveryFee: true, platformFee: true },
                _count: { id: true },
                where: { isSettled: false, createdAt: { gte: startDate, lte: endDate } },
            }),
        ]);
        return {
            totalPlatformRevenue: totalPlatformRevenue._sum.amount || 0,
            revenueByType: byType,
            unsettled: {
                count: unsettledCommissions._count.id,
                commissionPending: unsettledCommissions._sum.commissionAmt || 0,
                deliveryFeePending: unsettledCommissions._sum.deliveryFee || 0,
                platformFeePending: unsettledCommissions._sum.platformFee || 0,
            },
        };
    }
    async getCityRevenueBreakdown(startDate, endDate) {
        return this.prisma.revenueLedger.groupBy({
            by: ['citySlug', 'entryType'],
            _sum: { amount: true },
            where: { createdAt: { gte: startDate, lte: endDate } },
            orderBy: { citySlug: 'asc' },
        });
    }
    async getShopCommissionHistory(shopId, page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const [data, total] = await Promise.all([
            this.prisma.commission.findMany({
                where: { shopId },
                skip, take: limit,
                include: { rule: { select: { name: true, commissionPercent: true } } },
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.commission.count({ where: { shopId } }),
        ]);
        return { data, total, page, limit };
    }
    async getLedger(page = 1, limit = 50, entryType, citySlug) {
        const skip = (page - 1) * limit;
        const where = {};
        if (entryType)
            where.entryType = entryType;
        if (citySlug)
            where.citySlug = citySlug;
        const [data, total] = await Promise.all([
            this.prisma.revenueLedger.findMany({ where, skip, take: limit, orderBy: { createdAt: 'desc' } }),
            this.prisma.revenueLedger.count({ where }),
        ]);
        return { data, total, page, limit };
    }
};
exports.CommissionService = CommissionService;
exports.CommissionService = CommissionService = CommissionService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService])
], CommissionService);
//# sourceMappingURL=commission.service.js.map