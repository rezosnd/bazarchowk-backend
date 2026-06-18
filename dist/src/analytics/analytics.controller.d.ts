import { AnalyticsService } from './analytics.service';
export declare class AnalyticsController {
    private readonly analyticsService;
    constructor(analyticsService: AnalyticsService);
    getGlobalRevenue(startDate: string, endDate: string): Promise<{
        revenue: number;
        totalOrders: number;
        averageOrderValue: number;
    }>;
    getActiveUsers(): Promise<{
        DAU: number;
        MAU: number;
    }>;
    getFunnelMetrics(): Promise<{
        step1_AppOpens: number;
        step2_CartAdds: number;
        step3_Checkouts: number;
        step4_OrdersPlaced: number;
        conversionRate: string;
    }>;
    getShopAnalytics(shopId: string, startDate: string, endDate: string): Promise<{
        revenue: number;
        totalOrders: number;
        profileViews: number;
    }>;
}
