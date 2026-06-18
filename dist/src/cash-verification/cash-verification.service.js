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
var CashVerificationService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CashVerificationService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
const finance_service_1 = require("../finance/finance.service");
let CashVerificationService = CashVerificationService_1 = class CashVerificationService {
    prisma;
    notificationsService;
    financeService;
    logger = new common_1.Logger(CashVerificationService_1.name);
    constructor(prisma, notificationsService, financeService) {
        this.prisma = prisma;
        this.notificationsService = notificationsService;
        this.financeService = financeService;
    }
    async calculateExpectedAmount(riderId) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const codOrders = await this.prisma.order.aggregate({
            _sum: { totalAmount: true },
            where: {
                riderId,
                status: 'DELIVERED',
                paymentMethod: 'COD',
                createdAt: { gte: today }
            }
        });
        return codOrders._sum?.totalAmount || 0;
    }
    async submitCash(riderId, dto) {
        const expectedAmount = await this.calculateExpectedAmount(riderId);
        const verification = await this.prisma.cashVerification.create({
            data: {
                riderId,
                expectedAmount,
                submittedAmount: dto.submittedAmount,
                status: 'PENDING'
            }
        });
        return verification;
    }
    async verifyCash(adminId, verificationId, dto) {
        const verification = await this.prisma.cashVerification.findUnique({
            where: { id: verificationId },
            include: { rider: true }
        });
        if (!verification)
            throw new common_1.NotFoundException('Verification record not found');
        if (verification.status !== 'PENDING')
            throw new common_1.BadRequestException('Cash is already verified or disputed');
        const discrepancy = dto.verifiedAmount - verification.expectedAmount;
        return this.prisma.$transaction(async (tx) => {
            const updated = await tx.cashVerification.update({
                where: { id: verificationId },
                data: {
                    marketAdminId: adminId,
                    verifiedAmount: dto.verifiedAmount,
                    discrepancy,
                    status: 'VERIFIED'
                }
            });
            if (discrepancy < 0) {
                await tx.cashShortage.create({
                    data: {
                        riderId: verification.riderId,
                        verificationId: verification.id,
                        shortageAmount: Math.abs(discrepancy),
                        reason: 'Counted cash is less than expected COD collections'
                    }
                });
                await this.notificationsService.sendInAppNotification(verification.riderId, 'Cash Shortage Detected', `Your cash deposit was short by ₹${Math.abs(discrepancy)}. This has been logged for review.`, 'SYSTEM');
            }
            if (discrepancy > 0) {
                await this.notificationsService.sendInAppNotification(verification.riderId, 'Excess Cash Deposited', `You deposited ₹${discrepancy} more than expected. This has been recorded.`, 'SYSTEM');
            }
            const receipt = await tx.cashReceipt.create({
                data: {
                    verificationId: verification.id,
                    riderId: verification.riderId,
                    amount: dto.verifiedAmount
                }
            });
            await this.notificationsService.sendInAppNotification(verification.riderId, 'Cash Deposit Successful', `Your deposit of ₹${dto.verifiedAmount} has been verified and receipt #${receipt.receiptNumber} generated.`, 'SYSTEM');
            await this.financeService.recordLedgerEntry('Rider Cash Deposits', dto.verifiedAmount, 'CASH_COLLECTION', verification.id, `Cash deposit verified by Admin ${adminId} for Rider ${verification.riderId}`);
            this.logger.log(`Cash Verified: Rider ${verification.riderId} - Expected: ${verification.expectedAmount}, Counted: ${dto.verifiedAmount}`);
            return { verification: updated, receipt };
        }, { isolationLevel: 'Serializable' });
    }
    async getRiderHistory(riderId, page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const [data, total] = await Promise.all([
            this.prisma.cashVerification.findMany({
                where: { riderId },
                skip, take: limit,
                include: { receipt: true },
                orderBy: { date: 'desc' }
            }),
            this.prisma.cashVerification.count({ where: { riderId } })
        ]);
        return { data, total, page, limit };
    }
    async getPendingVerifications(page = 1, limit = 50) {
        const skip = (page - 1) * limit;
        const [data, total] = await Promise.all([
            this.prisma.cashVerification.findMany({
                where: { status: 'PENDING' },
                skip, take: limit,
                include: { rider: { select: { firstName: true, lastName: true, phone: true } } },
                orderBy: { date: 'asc' }
            }),
            this.prisma.cashVerification.count({ where: { status: 'PENDING' } })
        ]);
        return { data, total, page, limit };
    }
    async generateDailyReconciliationReport(dateString) {
        const targetDate = new Date(dateString);
        targetDate.setHours(0, 0, 0, 0);
        const nextDate = new Date(targetDate);
        nextDate.setDate(nextDate.getDate() + 1);
        const verifications = await this.prisma.cashVerification.findMany({
            where: {
                date: { gte: targetDate, lt: nextDate },
                status: 'VERIFIED'
            },
            include: {
                rider: { select: { firstName: true, lastName: true, phone: true } },
                marketAdmin: { select: { firstName: true, lastName: true } }
            }
        });
        const totalExpected = verifications.reduce((sum, v) => sum + v.expectedAmount, 0);
        const totalVerified = verifications.reduce((sum, v) => sum + (v.verifiedAmount || 0), 0);
        const totalShortage = verifications.filter(v => (v.discrepancy || 0) < 0).reduce((sum, v) => sum + Math.abs(v.discrepancy || 0), 0);
        const totalExcess = verifications.filter(v => (v.discrepancy || 0) > 0).reduce((sum, v) => sum + (v.discrepancy || 0), 0);
        return {
            date: targetDate,
            summary: {
                totalVerifications: verifications.length,
                totalExpected,
                totalVerified,
                totalShortage,
                totalExcess
            },
            verifications
        };
    }
    async getShortages(page = 1, limit = 50, status) {
        const skip = (page - 1) * limit;
        const whereClause = status ? { status } : {};
        const [data, total] = await Promise.all([
            this.prisma.cashShortage.findMany({
                where: whereClause,
                skip, take: limit,
                include: { rider: { select: { firstName: true, lastName: true, phone: true } } },
                orderBy: { createdAt: 'desc' }
            }),
            this.prisma.cashShortage.count({ where: whereClause })
        ]);
        return { data, total, page, limit };
    }
};
exports.CashVerificationService = CashVerificationService;
exports.CashVerificationService = CashVerificationService = CashVerificationService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService,
        finance_service_1.FinanceService])
], CashVerificationService);
//# sourceMappingURL=cash-verification.service.js.map