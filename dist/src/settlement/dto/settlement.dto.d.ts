export declare class RecordCashCollectionDto {
    orderId: string;
    amountCollected: number;
    notes?: string;
}
export declare class SubmitRiderDepositDto {
    collectionIds: string[];
    totalAmount: number;
    receiptImageUrl?: string;
}
export declare class VerifyDepositDto {
    status: 'VERIFIED' | 'REJECTED';
    rejectionReason?: string;
}
export declare class CreateSettlementDto {
    shopId: string;
    periodStart: string;
    periodEnd: string;
    commissionPercent?: number;
}
export declare class MarkSettlementPaidDto {
    paymentReference: string;
}
