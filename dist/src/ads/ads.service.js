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
exports.AdsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const wallet_service_1 = require("../wallet/wallet.service");
const notifications_service_1 = require("../notifications/notifications.service");
const client_1 = require("@prisma/client");
let AdsService = class AdsService {
    prisma;
    wallet;
    notifications;
    constructor(prisma, wallet, notifications) {
        this.prisma = prisma;
        this.wallet = wallet;
        this.notifications = notifications;
    }
    async createAdPlan(name, type, durationDays, price) {
        return this.prisma.adPlan.create({
            data: { name, type, durationDays, price }
        });
    }
    async approveAd(adId) {
        const ad = await this.prisma.advertisement.findUnique({ where: { id: adId }, include: { plan: true, shop: true } });
        if (!ad)
            throw new common_1.NotFoundException('Ad not found');
        const startDate = new Date();
        const endDate = new Date();
        endDate.setDate(startDate.getDate() + ad.plan.durationDays);
        const updated = await this.prisma.advertisement.update({
            where: { id: adId },
            data: { status: client_1.AdStatus.ACTIVE, startDate, endDate }
        });
        await this.notifications.sendInAppNotification(ad.shop.ownerId, 'Advertisement Approved!', `Your \${ad.plan.name} campaign is now live until \${endDate.toLocaleDateString()}`, 'SYSTEM');
        return updated;
    }
    async getAdPlans() {
        return this.prisma.adPlan.findMany({ where: { isActive: true } });
    }
    async purchaseAd(userId, shopId, planId, data) {
        const shop = await this.prisma.shop.findUnique({ where: { id: shopId } });
        if (!shop || shop.ownerId !== userId)
            throw new common_1.BadRequestException('Not authorized for this shop');
        const plan = await this.prisma.adPlan.findUnique({ where: { id: planId } });
        if (!plan || !plan.isActive)
            throw new common_1.NotFoundException('Ad plan not available');
        await this.wallet.debit(userId, plan.price, client_1.TransactionReason.PURCHASE, `Purchased \${plan.name} Ad Campaign`);
        const ad = await this.prisma.advertisement.create({
            data: {
                shopId,
                planId,
                type: plan.type,
                title: data.title,
                imageUrl: data.imageUrl,
                targetUrl: data.targetUrl,
                productId: data.productId,
                status: client_1.AdStatus.PENDING,
            }
        });
        return { message: 'Ad campaign purchased and is pending approval', ad };
    }
    async getActiveAds(type) {
        return this.prisma.advertisement.findMany({
            where: {
                status: client_1.AdStatus.ACTIVE,
                type,
                endDate: { gt: new Date() }
            },
            include: { shop: { select: { id: true, name: true, logoUrl: true } } }
        });
    }
    async recordImpression(adId) {
        await this.prisma.advertisement.update({
            where: { id: adId },
            data: { impressions: { increment: 1 } }
        });
    }
    async recordClick(adId) {
        await this.prisma.advertisement.update({
            where: { id: adId },
            data: { clicks: { increment: 1 } }
        });
    }
};
exports.AdsService = AdsService;
exports.AdsService = AdsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        wallet_service_1.WalletService,
        notifications_service_1.NotificationsService])
], AdsService);
//# sourceMappingURL=ads.service.js.map