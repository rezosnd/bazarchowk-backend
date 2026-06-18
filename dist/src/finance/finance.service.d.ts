import { PrismaService } from '../prisma/prisma.service';
import { RecordExpenseDto, RecordTransactionDto, FinanceReportQueryDto } from './dto/finance.dto';
export declare class FinanceService {
    private readonly prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    ensureAccountExists(name: string, type: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        type: string;
        description: string | null;
        isActive: boolean;
        currency: string;
        balance: number;
    }>;
    recordLedgerEntry(accountName: string, amount: number, transactionType: string, referenceId?: string, description?: string): Promise<{
        id: string;
        createdAt: Date;
        description: string | null;
        referenceId: string | null;
        amount: number;
        accountId: string;
        referenceType: string | null;
        transactionType: string;
    }>;
    getAccountBalances(): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        type: string;
        description: string | null;
        isActive: boolean;
        currency: string;
        balance: number;
    }[]>;
    getLedgerEntries(accountId: string, page?: number, limit?: number): Promise<{
        data: {
            id: string;
            createdAt: Date;
            description: string | null;
            referenceId: string | null;
            amount: number;
            accountId: string;
            referenceType: string | null;
            transactionType: string;
        }[];
        total: number;
        page: number;
        limit: number;
    }>;
    recordExpense(userId: string, dto: RecordExpenseDto): Promise<{
        category: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        description: string;
        date: Date;
        amount: number;
        currency: string;
        receiptUrl: string | null;
        isReconciled: boolean;
        recordedById: string;
    }>;
    getExpenses(page?: number, limit?: number): Promise<{
        data: ({
            recordedBy: {
                email: string | null;
                firstName: string | null;
                lastName: string | null;
            };
        } & {
            category: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            description: string;
            date: Date;
            amount: number;
            currency: string;
            receiptUrl: string | null;
            isReconciled: boolean;
            recordedById: string;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    recordTransaction(dto: RecordTransactionDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        type: string;
        status: string;
        referenceId: string | null;
        amount: number;
        currency: string;
        method: string;
        transactionId: string;
        referenceType: string | null;
    }>;
    updateTransactionStatus(transactionId: string, status: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        type: string;
        status: string;
        referenceId: string | null;
        amount: number;
        currency: string;
        method: string;
        transactionId: string;
        referenceType: string | null;
    }>;
    getProfitAndLossReport(query: FinanceReportQueryDto): Promise<{
        period: {
            startDate: Date;
            endDate: Date;
        };
        totalRevenue: number;
        totalExpenses: number;
        netProfit: number;
        margin: number;
    }>;
}
