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
var SettlementAutomationService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettlementAutomationService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
const settlement_service_1 = require("./settlement.service");
const schedule_1 = require("@nestjs/schedule");
let SettlementAutomationService = SettlementAutomationService_1 = class SettlementAutomationService {
    prisma;
    notificationsService;
    settlementService;
    logger = new common_1.Logger(SettlementAutomationService_1.name);
    constructor(prisma, notificationsService, settlementService) {
        this.prisma = prisma;
        this.notificationsService = notificationsService;
        this.settlementService = settlementService;
    }
    async generateSettlementBatch(frequency, periodStart, periodEnd) {
        this.logger.log(`Generating ${frequency} settlement batch for period: ${periodStart.toISOString()} to ${periodEnd.toISOString()}`);
        const batch = await this.prisma.settlementBatch.create({
            data: {
                frequency,
                periodStart,
                periodEnd,
                status: 'PROCESSING'
            }
        });
        try {
            const unsettledOrders = await this.prisma.order.groupBy({
                by: ['shopId'],
                where: {
                    status: 'DELIVERED',
                    createdAt: { gte: periodStart, lte: periodEnd },
                    settlementItem: null
                }
            });
            let totalShops = 0;
            let totalGross = 0;
            let totalPlatformFee = 0;
            let totalNetPayable = 0;
            for (const group of unsettledOrders) {
                const shopSettlement = await this.settlementService.createShopSettlement('SYSTEM_AUTOMATION', {
                    shopId: group.shopId,
                    periodStart: periodStart.toISOString(),
                    periodEnd: periodEnd.toISOString()
                });
                await this.prisma.shopSettlement.update({
                    where: { id: shopSettlement.id },
                    data: { batchId: batch.id }
                });
                await this.prisma.settlementReport.create({
                    data: {
                        batchId: batch.id,
                        shopId: group.shopId,
                        totalOrders: shopSettlement.items.length,
                        grossRevenue: shopSettlement.totalOrderAmount,
                        commissionDeducted: shopSettlement.platformCommission,
                        deliveryFeeDeducted: shopSettlement.deliveryFeeTotal,
                        netPayout: shopSettlement.netSettlementAmt
                    }
                });
                totalShops++;
                totalGross += shopSettlement.totalOrderAmount;
                totalPlatformFee += shopSettlement.platformCommission;
                totalNetPayable += shopSettlement.netSettlementAmt;
            }
            const finalizedBatch = await this.prisma.settlementBatch.update({
                where: { id: batch.id },
                data: {
                    status: 'PENDING',
                    totalShops,
                    totalAmount: totalGross,
                    platformFee: totalPlatformFee,
                    netPayable: totalNetPayable
                }
            });
            this.logger.log(`Successfully generated batch ${finalizedBatch.batchNumber} with ${totalShops} shops.`);
            this.logger.log(`Action Required: Batch ${finalizedBatch.batchNumber} requires approval.`);
            return finalizedBatch;
        }
        catch (error) {
            this.logger.error(`Failed to process batch ${batch.batchNumber}:`, error.stack);
            await this.prisma.settlementBatch.update({
                where: { id: batch.id },
                data: { status: 'FAILED' }
            });
            throw error;
        }
    }
    async approveSettlementBatch(adminId, batchId) {
        const batch = await this.prisma.settlementBatch.findUnique({
            where: { id: batchId },
            include: { shopSettlements: { include: { shop: true } } }
        });
        if (!batch)
            throw new common_1.NotFoundException('Batch not found');
        if (batch.status !== 'PENDING')
            throw new common_1.BadRequestException('Batch is not pending approval');
        const approvedBatch = await this.prisma.settlementBatch.update({
            where: { id: batchId },
            data: {
                status: 'APPROVED',
                approvedById: adminId,
                approvedAt: new Date()
            }
        });
        for (const settlement of batch.shopSettlements) {
            await this.notificationsService.sendInAppNotification(settlement.shop.ownerId, 'Settlement Approved', `Your settlement for ₹${settlement.netSettlementAmt.toFixed(2)} is approved and will be credited soon.`, 'SYSTEM');
        }
        return approvedBatch;
    }
    async getSettlementBatches(page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const [data, total] = await Promise.all([
            this.prisma.settlementBatch.findMany({
                skip, take: limit,
                orderBy: { createdAt: 'desc' },
                include: { approvedBy: { select: { firstName: true, lastName: true } } }
            }),
            this.prisma.settlementBatch.count()
        ]);
        return { data, total, page, limit };
    }
    async handleDailySettlements() {
        this.logger.log('CRON: Triggering Daily Settlement Batch');
        const now = new Date();
        const start = new Date(now);
        start.setDate(start.getDate() - 1);
        start.setHours(0, 0, 0, 0);
        const end = new Date(now);
        end.setDate(end.getDate() - 1);
        end.setHours(23, 59, 59, 999);
        await this.generateSettlementBatch('DAILY', start, end);
    }
};
exports.SettlementAutomationService = SettlementAutomationService;
__decorate([
    (0, schedule_1.Cron)(schedule_1.CronExpression.EVERY_DAY_AT_1AM),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SettlementAutomationService.prototype, "handleDailySettlements", null);
exports.SettlementAutomationService = SettlementAutomationService = SettlementAutomationService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService,
        settlement_service_1.SettlementService])
], SettlementAutomationService);
//# sourceMappingURL=settlement-automation.service.js.map