import { PrismaService } from '../prisma/prisma.service';
export declare class AnalyticsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    logEvent(eventName: string, data: {
        userId?: string;
        entityId?: string;
        metadata?: any;
    }): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        actionType: string;
        entityId: string | null;
        metadata: string | null;
    } | undefined>;
    getGlobalRevenue(startDate: Date, endDate: Date): Promise<{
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
    getShopAnalytics(shopId: string, startDate: Date, endDate: Date): Promise<{
        revenue: number;
        totalOrders: number;
        profileViews: number;
    }>;
}
