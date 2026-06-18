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
exports.LoyaltyService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
const wallet_service_1 = require("../wallet/wallet.service");
const client_1 = require("@prisma/client");
let LoyaltyService = class LoyaltyService {
    prisma;
    notifications;
    wallet;
    POINTS_TO_INR_RATIO = 50;
    REFERRAL_BONUS_POINTS = 500;
    constructor(prisma, notifications, wallet) {
        this.prisma = prisma;
        this.notifications = notifications;
        this.wallet = wallet;
    }
    async getLoyaltyAccount(userId) {
        let account = await this.prisma.loyaltyAccount.findUnique({
            where: { userId },
            include: {
                transactions: {
                    orderBy: { createdAt: 'desc' },
                    take: 20,
                }
            }
        });
        if (!account) {
            account = await this.prisma.loyaltyAccount.create({
                data: { userId },
                include: { transactions: true }
            });
        }
        const user = await this.prisma.user.findUnique({ where: { id: userId }, select: { referralCode: true } });
        return { ...account, referralCode: user?.referralCode };
    }
    async addPoints(userId, points, reason, description, referenceId) {
        const account = await this.getLoyaltyAccount(userId);
        const transaction = await this.prisma.$transaction(async (prisma) => {
            const updated = await prisma.loyaltyAccount.update({
                where: { id: account.id },
                data: { points: { increment: points } }
            });
            const tx = await prisma.loyaltyTransaction.create({
                data: {
                    accountId: account.id,
                    type: client_1.LoyaltyTransactionType.EARNED,
                    points,
                    reason,
                    description,
                    referenceId,
                }
            });
            return tx;
        });
        await this.notifications.sendInAppNotification(userId, 'Points Earned! 🎉', `You just earned \${points} loyalty points!`, 'SYSTEM');
        return transaction;
    }
    async redeemPoints(userId, pointsToRedeem) {
        if (pointsToRedeem <= 0)
            throw new common_1.BadRequestException('Points must be positive');
        const account = await this.getLoyaltyAccount(userId);
        if (account.points < pointsToRedeem) {
            throw new common_1.BadRequestException('Insufficient loyalty points');
        }
        const conversionAmount = pointsToRedeem / this.POINTS_TO_INR_RATIO;
        await this.prisma.$transaction(async (prisma) => {
            await prisma.loyaltyAccount.update({
                where: { id: account.id },
                data: { points: { decrement: pointsToRedeem } }
            });
            await prisma.loyaltyTransaction.create({
                data: {
                    accountId: account.id,
                    type: client_1.LoyaltyTransactionType.REDEEMED,
                    points: pointsToRedeem,
                    reason: client_1.LoyaltyReason.PROMOTION,
                    description: 'Converted to Wallet Cash',
                }
            });
        });
        await this.wallet.credit(userId, conversionAmount, client_1.TransactionReason.CASHBACK, 'Loyalty Points Redemption');
        return { message: `Successfully converted \${pointsToRedeem} points to ₹\${conversionAmount}` };
    }
    async processReferral(newUserId, referralCode) {
        const referrer = await this.prisma.user.findUnique({ where: { referralCode } });
        if (!referrer)
            throw new common_1.NotFoundException('Invalid referral code');
        if (referrer.id === newUserId)
            throw new common_1.BadRequestException('Cannot refer yourself');
        const existing = await this.prisma.referral.findUnique({ where: { referredId: newUserId } });
        if (existing)
            throw new common_1.BadRequestException('User already used a referral code');
        await this.prisma.referral.create({
            data: {
                referrerId: referrer.id,
                referredId: newUserId,
                isRewardClaimed: true,
            }
        });
        await this.addPoints(referrer.id, this.REFERRAL_BONUS_POINTS, client_1.LoyaltyReason.REFERRAL, 'Friend signed up');
        await this.addPoints(newUserId, this.REFERRAL_BONUS_POINTS, client_1.LoyaltyReason.REFERRAL, 'Sign up bonus');
        return { message: 'Referral applied successfully' };
    }
};
exports.LoyaltyService = LoyaltyService;
exports.LoyaltyService = LoyaltyService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService,
        wallet_service_1.WalletService])
], LoyaltyService);
//# sourceMappingURL=loyalty.service.js.map