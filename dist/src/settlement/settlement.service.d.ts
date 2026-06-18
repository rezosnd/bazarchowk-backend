import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { RecordCashCollectionDto, SubmitRiderDepositDto, VerifyDepositDto, CreateSettlementDto, MarkSettlementPaidDto } from './dto/settlement.dto';
export declare class SettlementService {
    private readonly prisma;
    private readonly notificationsService;
    private readonly logger;
    constructor(prisma: PrismaService, notificationsService: NotificationsService);
    recordCashCollection(riderId: string, dto: RecordCashCollectionDto): Promise<{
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
    getRiderCashSummary(riderId: string): Promise<{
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
    submitRiderDeposit(riderId: string, dto: SubmitRiderDepositDto): Promise<{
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
    verifyDeposit(depositId: string, adminId: string, dto: VerifyDepositDto): Promise<{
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
    createShopSettlement(adminId: string, dto: CreateSettlementDto): Promise<{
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
    markSettlementPaid(settlementId: string, dto: MarkSettlementPaidDto): Promise<{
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
    getSettlementReport(startDate: Date, endDate: Date): Promise<{
        totalSettledToShops: number;
        totalCommissionEarned: number;
        pendingSettlements: number;
    }>;
}
