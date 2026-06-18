import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { CreateCommissionRuleDto, CalculateCommissionDto } from './dto/commission.dto';
export declare class CommissionService {
    private readonly prisma;
    private readonly notificationsService;
    private readonly logger;
    constructor(prisma: PrismaService, notificationsService: NotificationsService);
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
    updateRule(id: string, data: Partial<CreateCommissionRuleDto>): Promise<{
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
    toggleRule(id: string, isActive: boolean): Promise<{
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
    resolveRule(shopId: string, citySlug?: string, categoryId?: string): Promise<any>;
    calculateAndRecord(dto: CalculateCommissionDto): Promise<{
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
    recordAdRevenue(adId: string, shopId: string, days: number, type: 'SHOP' | 'PRODUCT', citySlug?: string): Promise<{
        adId: string;
        amount: number;
        days: number;
        ratePerDay: any;
    }>;
    getRevenueSummary(startDate: Date, endDate: Date, citySlug?: string): Promise<{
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
    getCityRevenueBreakdown(startDate: Date, endDate: Date): Promise<(import("@prisma/client").Prisma.PickEnumerable<import("@prisma/client").Prisma.RevenueLedgerGroupByOutputType, ("citySlug" | "entryType")[]> & {
        _sum: {
            amount: number | null;
        };
    })[]>;
    getShopCommissionHistory(shopId: string, page?: number, limit?: number): Promise<{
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
