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
var FraudService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.FraudService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let FraudService = FraudService_1 = class FraudService {
    prisma;
    logger = new common_1.Logger(FraudService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async detectMultipleAccounts(ipAddress, deviceInfo) {
        const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
        const recentSessions = await this.prisma.session.count({
            where: {
                ipAddress,
                createdAt: { gte: twentyFourHoursAgo },
            }
        });
        if (recentSessions >= 3) {
            await this.logFraud({
                ipAddress,
                deviceInfo,
                fraudType: 'MULTIPLE_ACCOUNTS',
                riskScore: 85,
                description: `High registration volume (${recentSessions} accounts) from IP ${ipAddress} in 24 hours.`
            });
            return true;
        }
        return false;
    }
    async checkFakeOrder(userId) {
        const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
        const cancelledOrders = await this.prisma.order.count({
            where: {
                customerId: userId,
                status: 'CANCELLED',
                createdAt: { gte: oneHourAgo }
            }
        });
        if (cancelledOrders >= 3) {
            await this.logFraud({
                userId,
                fraudType: 'FAKE_ORDER',
                riskScore: 90,
                description: `User cancelled ${cancelledOrders} orders within the last hour.`
            });
            return true;
        }
        return false;
    }
    async checkCouponAbuse(userId, couponCode, ipAddress) {
        const previousUsagesByIp = await this.prisma.session.count({
            where: {
                ipAddress,
                userId: { not: userId }
            }
        });
        if (previousUsagesByIp > 0 && couponCode.toUpperCase().includes('NEW')) {
            await this.logFraud({
                userId,
                ipAddress,
                fraudType: 'COUPON_ABUSE',
                riskScore: 75,
                description: `Attempted to use NEW USER coupon from an IP address associated with older accounts.`
            });
            return true;
        }
        return false;
    }
    async logFraud(data) {
        this.logger.warn(`[FRAUD ALERT] Type: ${data.fraudType} | Score: ${data.riskScore} | ${data.description}`);
        await this.prisma.fraudLog.create({
            data: {
                userId: data.userId,
                ipAddress: data.ipAddress,
                deviceInfo: data.deviceInfo,
                fraudType: data.fraudType,
                riskScore: data.riskScore,
                description: data.description,
            }
        });
    }
};
exports.FraudService = FraudService;
exports.FraudService = FraudService = FraudService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], FraudService);
//# sourceMappingURL=fraud.service.js.map