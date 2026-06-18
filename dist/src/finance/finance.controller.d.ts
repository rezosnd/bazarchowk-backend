import { FinanceService } from './finance.service';
import { RecordExpenseDto, RecordTransactionDto, FinanceReportQueryDto } from './dto/finance.dto';
export declare class FinanceController {
    private readonly financeService;
    constructor(financeService: FinanceService);
    getAccounts(): Promise<{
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
    getLedger(accountId: string, page?: string, limit?: string): Promise<{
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
    recordExpense(dto: RecordExpenseDto, user: any): Promise<{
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
    getExpenses(page?: string, limit?: string): Promise<{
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
    getPnlReport(query: FinanceReportQueryDto): Promise<{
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
