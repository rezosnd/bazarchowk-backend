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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let AnalyticsService = class AnalyticsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async logEvent(eventName, data) {
        if (!data.userId)
            return;
        return this.prisma.userActivity.create({
            data: {
                actionType: eventName,
                userId: data.userId,
                entityId: data.entityId,
                metadata: data.metadata ? JSON.stringify(data.metadata) : undefined,
            }
        });
    }
    async getGlobalRevenue(startDate, endDate) {
        const orders = await this.prisma.order.aggregate({
            _sum: { totalAmount: true },
            where: {
                createdAt: { gte: startDate, lte: endDate },
                status: { in: ['DELIVERED'] }
            }
        });
        const totalOrders = await this.prisma.order.count({
            where: { createdAt: { gte: startDate, lte: endDate }, status: 'DELIVERED' }
        });
        return {
            revenue: orders._sum.totalAmount || 0,
            totalOrders,
            averageOrderValue: totalOrders > 0 ? (orders._sum.totalAmount || 0) / totalOrders : 0
        };
    }
    async getActiveUsers() {
        const now = new Date();
        const oneDayAgo = new Date(now.getTime() - 24 * 60 * 60 * 1000);
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        const dauQuery = await this.prisma.loginHistory.groupBy({
            by: ['userId'],
            where: { loginTime: { gte: oneDayAgo } }
        });
        const mauQuery = await this.prisma.loginHistory.groupBy({
            by: ['userId'],
            where: { loginTime: { gte: thirtyDaysAgo } }
        });
        return {
            DAU: dauQuery.length,
            MAU: mauQuery.length,
        };
    }
    async getFunnelMetrics() {
        const appOpens = await this.prisma.userActivity.count({ where: { actionType: 'APP_OPEN' } });
        const cartAdds = await this.prisma.userActivity.count({ where: { actionType: 'ADD_TO_CART' } });
        const checkouts = await this.prisma.userActivity.count({ where: { actionType: 'CHECKOUT_STARTED' } });
        const orders = await this.prisma.order.count();
        return {
            step1_AppOpens: appOpens,
            step2_CartAdds: cartAdds,
            step3_Checkouts: checkouts,
            step4_OrdersPlaced: orders,
            conversionRate: appOpens > 0 ? ((orders / appOpens) * 100).toFixed(2) + '%' : '0%'
        };
    }
    async getShopAnalytics(shopId, startDate, endDate) {
        const revenue = await this.prisma.order.aggregate({
            _sum: { totalAmount: true },
            where: { shopId, createdAt: { gte: startDate, lte: endDate }, status: 'DELIVERED' }
        });
        const totalOrders = await this.prisma.order.count({
            where: { shopId, createdAt: { gte: startDate, lte: endDate }, status: 'DELIVERED' }
        });
        const profileViews = await this.prisma.userActivity.count({
            where: { entityId: shopId, actionType: 'PROFILE_VIEW', createdAt: { gte: startDate, lte: endDate } }
        });
        return {
            revenue: revenue._sum.totalAmount || 0,
            totalOrders,
            profileViews
        };
    }
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AnalyticsService);
//# sourceMappingURL=analytics.service.js.map