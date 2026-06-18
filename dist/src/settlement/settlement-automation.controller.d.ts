import { SettlementAutomationService } from './settlement-automation.service';
import { GenerateSettlementBatchDto } from './dto/settlement-automation.dto';
export declare class SettlementAutomationController {
    private readonly automationService;
    constructor(automationService: SettlementAutomationService);
    generateBatch(dto: GenerateSettlementBatchDto): Promise<{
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
    approveBatch(user: any, batchId: string): Promise<{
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
    getBatches(page?: string, limit?: string): Promise<{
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
}
