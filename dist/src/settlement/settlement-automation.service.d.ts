import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { SettlementService } from './settlement.service';
export declare class SettlementAutomationService {
    private readonly prisma;
    private readonly notificationsService;
    private readonly settlementService;
    private readonly logger;
    constructor(prisma: PrismaService, notificationsService: NotificationsService, settlementService: SettlementService);
    generateSettlementBatch(frequency: 'DAILY' | 'WEEKLY' | 'MONTHLY', periodStart: Date, periodEnd: Date): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        platformFee: number;
        totalAmount: number;
        currency: string;
        totalShops: number;
        periodStart: Date;
        periodEnd: Date;
        batchNumber: string;
        frequency: string;
        netPayable: number;
        approvedAt: Date | null;
        approvedById: string | null;
    }>;
    approveSettlementBatch(adminId: string, batchId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        platformFee: number;
        totalAmount: number;
        currency: string;
        totalShops: number;
        periodStart: Date;
        periodEnd: Date;
        batchNumber: string;
        frequency: string;
        netPayable: number;
        approvedAt: Date | null;
        approvedById: string | null;
    }>;
    getSettlementBatches(page?: number, limit?: number): Promise<{
        data: ({
            approvedBy: {
                firstName: string | null;
                lastName: string | null;
            } | null;
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: string;
            platformFee: number;
            totalAmount: number;
            currency: string;
            totalShops: number;
            periodStart: Date;
            periodEnd: Date;
            batchNumber: string;
            frequency: string;
            netPayable: number;
            approvedAt: Date | null;
            approvedById: string | null;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    handleDailySettlements(): Promise<void>;
}
