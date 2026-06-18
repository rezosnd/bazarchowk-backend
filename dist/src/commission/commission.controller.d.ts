import { CommissionService } from './commission.service';
import { CreateCommissionRuleDto, CalculateCommissionDto } from './dto/commission.dto';
export declare class CommissionController {
    private readonly commissionService;
    constructor(commissionService: CommissionService);
    createRule(dto: CreateCommissionRuleDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        isActive: boolean;
        scope: string;
        categoryId: string | null;
        shopId: string | null;
        platformFeePercent: number;
        commissionPercent: number;
        citySlug: string | null;
        deliveryFeeFixed: number;
        featuredShopDailyRate: number;
        featuredProductDailyRate: number;
    }>;
    getAllRules(): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        isActive: boolean;
        scope: string;
        categoryId: string | null;
        shopId: string | null;
        platformFeePercent: number;
        commissionPercent: number;
        citySlug: string | null;
        deliveryFeeFixed: number;
        featuredShopDailyRate: number;
        featuredProductDailyRate: number;
    }[]>;
    updateRule(id: string, dto: Partial<CreateCommissionRuleDto>): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        isActive: boolean;
        scope: string;
        categoryId: string | null;
        shopId: string | null;
        platformFeePercent: number;
        commissionPercent: number;
        citySlug: string | null;
        deliveryFeeFixed: number;
        featuredShopDailyRate: number;
        featuredProductDailyRate: number;
    }>;
    toggleRule(id: string, body: {
        isActive: boolean;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        isActive: boolean;
        scope: string;
        categoryId: string | null;
        shopId: string | null;
        platformFeePercent: number;
        commissionPercent: number;
        citySlug: string | null;
        deliveryFeeFixed: number;
        featuredShopDailyRate: number;
        featuredProductDailyRate: number;
    }>;
    calculateCommission(dto: CalculateCommissionDto): Promise<{
        id: string;
        createdAt: Date;
        shopId: string;
        orderId: string;
        deliveryFee: number;
        platformFee: number;
        settledAt: Date | null;
        orderAmount: number;
        ruleId: string | null;
        commissionAmt: number;
        netShopPayable: number;
        isSettled: boolean;
    }>;
    getShopCommissions(shopId: string, page?: number, limit?: number): Promise<{
        data: ({
            rule: {
                name: string;
                commissionPercent: number;
            } | null;
        } & {
            id: string;
            createdAt: Date;
            shopId: string;
            orderId: string;
            deliveryFee: number;
            platformFee: number;
            settledAt: Date | null;
            orderAmount: number;
            ruleId: string | null;
            commissionAmt: number;
            netShopPayable: number;
            isSettled: boolean;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    getRevenueSummary(startDate: string, endDate: string, citySlug?: string): Promise<{
        totalPlatformRevenue: number;
        revenueByType: (import("@prisma/client").Prisma.PickEnumerable<import("@prisma/client").Prisma.RevenueLedgerGroupByOutputType, "entryType"[]> & {
            _count: {
                id: number;
            };
            _sum: {
                amount: number | null;
            };
        })[];
        unsettled: {
            count: number;
            commissionPending: number;
            deliveryFeePending: number;
            platformFeePending: number;
        };
    }>;
    getCityBreakdown(startDate: string, endDate: string): Promise<(import("@prisma/client").Prisma.PickEnumerable<import("@prisma/client").Prisma.RevenueLedgerGroupByOutputType, ("citySlug" | "entryType")[]> & {
        _sum: {
            amount: number | null;
        };
    })[]>;
    getLedger(page?: number, limit?: number, entryType?: string, citySlug?: string): Promise<{
        data: {
            id: string;
            createdAt: Date;
            description: string | null;
            shopId: string | null;
            referenceId: string;
            amount: number;
            currency: string;
            citySlug: string | null;
            entryType: string;
            referenceType: string;
        }[];
        total: number;
        page: number;
        limit: number;
    }>;
}
