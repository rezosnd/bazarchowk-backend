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
var FinanceService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinanceService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let FinanceService = FinanceService_1 = class FinanceService {
    prisma;
    logger = new common_1.Logger(FinanceService_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async ensureAccountExists(name, type) {
        let account = await this.prisma.financeAccount.findUnique({ where: { name } });
        if (!account) {
            account = await this.prisma.financeAccount.create({
                data: { name, type }
            });
        }
        return account;
    }
    async recordLedgerEntry(accountName, amount, transactionType, referenceId, description) {
        const accountType = amount > 0 ? 'REVENUE' : 'EXPENSE';
        const account = await this.ensureAccountExists(accountName, accountType);
        return this.prisma.$transaction(async (tx) => {
            const entry = await tx.ledgerEntry.create({
                data: {
                    accountId: account.id,
                    amount,
                    transactionType,
                    referenceId,
                    description
                }
            });
            await tx.financeAccount.update({
                where: { id: account.id },
                data: { balance: { increment: amount } }
            });
            return entry;
        }, { isolationLevel: 'Serializable' });
    }
    async getAccountBalances() {
        return this.prisma.financeAccount.findMany({
            orderBy: { type: 'asc' }
        });
    }
    async getLedgerEntries(accountId, page = 1, limit = 50) {
        const skip = (page - 1) * limit;
        const [data, total] = await Promise.all([
            this.prisma.ledgerEntry.findMany({
                where: { accountId },
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' }
            }),
            this.prisma.ledgerEntry.count({ where: { accountId } })
        ]);
        return { data, total, page, limit };
    }
    async recordExpense(userId, dto) {
        const expense = await this.prisma.expense.create({
            data: {
                ...dto,
                date: new Date(dto.date),
                recordedById: userId
            }
        });
        await this.recordLedgerEntry(`Operating Expense: ${dto.category}`, -Math.abs(dto.amount), 'EXPENSE_PAYOUT', expense.id, dto.description);
        this.logger.log(`Expense recorded: ${dto.category} - ₹${dto.amount}`);
        return expense;
    }
    async getExpenses(page = 1, limit = 50) {
        const skip = (page - 1) * limit;
        const [data, total] = await Promise.all([
            this.prisma.expense.findMany({
                skip,
                take: limit,
                orderBy: { date: 'desc' },
                include: { recordedBy: { select: { firstName: true, lastName: true, email: true } } }
            }),
            this.prisma.expense.count()
        ]);
        return { data, total, page, limit };
    }
    async recordTransaction(dto) {
        const existing = await this.prisma.financialTransaction.findUnique({
            where: { transactionId: dto.transactionId }
        });
        if (existing)
            throw new common_1.BadRequestException('Transaction ID already exists');
        return this.prisma.financialTransaction.create({
            data: dto
        });
    }
    async updateTransactionStatus(transactionId, status) {
        return this.prisma.financialTransaction.update({
            where: { transactionId },
            data: { status }
        });
    }
    async getProfitAndLossReport(query) {
        const startDate = new Date(query.startDate);
        const endDate = new Date(query.endDate);
        const [revenueEntries, expenseEntries] = await Promise.all([
            this.prisma.ledgerEntry.aggregate({
                _sum: { amount: true },
                where: {
                    amount: { gt: 0 },
                    createdAt: { gte: startDate, lte: endDate }
                }
            }),
            this.prisma.expense.aggregate({
                _sum: { amount: true },
                where: {
                    date: { gte: startDate, lte: endDate }
                }
            })
        ]);
        const totalRevenue = revenueEntries._sum.amount || 0;
        const totalExpenses = expenseEntries._sum.amount || 0;
        const netProfit = totalRevenue - totalExpenses;
        return {
            period: { startDate, endDate },
            totalRevenue,
            totalExpenses,
            netProfit,
            margin: totalRevenue > 0 ? (netProfit / totalRevenue) * 100 : 0
        };
    }
};
exports.FinanceService = FinanceService;
exports.FinanceService = FinanceService = FinanceService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], FinanceService);
//# sourceMappingURL=finance.service.js.map