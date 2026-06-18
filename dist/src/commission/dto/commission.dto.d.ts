export declare class CreateCommissionRuleDto {
    name: string;
    scope: string;
    citySlug?: string;
    categoryId?: string;
    shopId?: string;
    commissionPercent: number;
    deliveryFeeFixed: number;
    platformFeePercent: number;
    featuredShopDailyRate?: number;
    featuredProductDailyRate?: number;
}
export declare class CalculateCommissionDto {
    orderId: string;
    shopId: string;
    orderAmount: number;
    ruleId?: string;
}
export declare class RevenueReportQueryDto {
    startDate: string;
    endDate: string;
    groupBy?: string;
    citySlug?: string;
}
