import { SettlementService } from './settlement.service';
import { RecordCashCollectionDto, SubmitRiderDepositDto, VerifyDepositDto, CreateSettlementDto, MarkSettlementPaidDto } from './dto/settlement.dto';
export declare class SettlementController {
    private readonly settlementService;
    constructor(settlementService: SettlementService);
    recordCashCollection(dto: RecordCashCollectionDto, user: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        notes: string | null;
        orderId: string;
        riderId: string;
        amountCollected: number;
        riderDepositId: string | null;
    }>;
    getRiderCashSummary(user: any): Promise<{
        pendingCollections: ({
            order: {
                orderNumber: string;
                totalAmount: number;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: string;
            notes: string | null;
            orderId: string;
            riderId: string;
            amountCollected: number;
            riderDepositId: string | null;
        })[];
        totalOutstanding: number;
    }>;
    submitDeposit(dto: SubmitRiderDepositDto, user: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        riderId: string;
        totalAmount: number;
        receiptImageUrl: string | null;
        rejectionReason: string | null;
        depositDate: Date;
        verifiedAt: Date | null;
        verifiedById: string | null;
    }>;
    getPendingDeposits(): Promise<({
        rider: {
            firstName: string | null;
            lastName: string | null;
            phone: string | null;
        };
        collections: ({
            order: {
                orderNumber: string;
                totalAmount: number;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: string;
            notes: string | null;
            orderId: string;
            riderId: string;
            amountCollected: number;
            riderDepositId: string | null;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        riderId: string;
        totalAmount: number;
        receiptImageUrl: string | null;
        rejectionReason: string | null;
        depositDate: Date;
        verifiedAt: Date | null;
        verifiedById: string | null;
    })[]>;
    verifyDeposit(id: string, dto: VerifyDepositDto, user: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        riderId: string;
        totalAmount: number;
        receiptImageUrl: string | null;
        rejectionReason: string | null;
        depositDate: Date;
        verifiedAt: Date | null;
        verifiedById: string | null;
    }>;
    createSettlement(dto: CreateSettlementDto, user: any): Promise<{
        shop: {
            name: string;
            ownerId: string;
        };
        items: {
            commission: number;
            id: string;
            orderId: string;
            deliveryFee: number;
            settlementId: string;
            orderAmount: number;
            netAmount: number;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        shopId: string;
        periodStart: Date;
        periodEnd: Date;
        paymentReference: string | null;
        totalOrderAmount: number;
        platformCommission: number;
        deliveryFeeTotal: number;
        netSettlementAmt: number;
        settledAt: Date | null;
        settledById: string;
        batchId: string | null;
    }>;
    getSettlements(shopId?: string, status?: string, page?: number, limit?: number): Promise<{
        data: ({
            shop: {
                city: string;
                id: string;
                name: string;
            };
            _count: {
                items: number;
            };
            settledBy: {
                email: string | null;
                firstName: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: string;
            shopId: string;
            periodStart: Date;
            periodEnd: Date;
            paymentReference: string | null;
            totalOrderAmount: number;
            platformCommission: number;
            deliveryFeeTotal: number;
            netSettlementAmt: number;
            settledAt: Date | null;
            settledById: string;
            batchId: string | null;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    markPaid(id: string, dto: MarkSettlementPaidDto): Promise<{
        shop: {
            name: string;
            ownerId: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        shopId: string;
        periodStart: Date;
        periodEnd: Date;
        paymentReference: string | null;
        totalOrderAmount: number;
        platformCommission: number;
        deliveryFeeTotal: number;
        netSettlementAmt: number;
        settledAt: Date | null;
        settledById: string;
        batchId: string | null;
    }>;
    getReport(startDate: string, endDate: string): Promise<{
        totalSettledToShops: number;
        totalCommissionEarned: number;
        pendingSettlements: number;
    }>;
}
