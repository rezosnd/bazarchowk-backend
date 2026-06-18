export declare class RecordExpenseDto {
    category: string;
    amount: number;
    date: string;
    description: string;
    receiptUrl?: string;
}
export declare class RecordTransactionDto {
    transactionId: string;
    type: string;
    method: string;
    amount: number;
    status: string;
    referenceId?: string;
    referenceType?: string;
}
export declare class FinanceReportQueryDto {
    startDate: string;
    endDate: string;
}
