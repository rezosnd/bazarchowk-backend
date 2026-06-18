import { PrismaService } from '../prisma/prisma.service';
import { WalletService } from '../wallet/wallet.service';
import { NotificationsService } from '../notifications/notifications.service';
import { AdType } from '@prisma/client';
export declare class AdsService {
    private readonly prisma;
    private readonly wallet;
    private readonly notifications;
    constructor(prisma: PrismaService, wallet: WalletService, notifications: NotificationsService);
    createAdPlan(name: string, type: AdType, durationDays: number, price: number): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        type: import("@prisma/client").$Enums.AdType;
        isActive: boolean;
        price: number;
        durationDays: number;
    }>;
    approveAd(adId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string | null;
        type: import("@prisma/client").$Enums.AdType;
        status: import("@prisma/client").$Enums.AdStatus;
        imageUrl: string | null;
        shopId: string;
        productId: string | null;
        planId: string;
        targetUrl: string | null;
        startDate: Date | null;
        endDate: Date | null;
        impressions: number;
        clicks: number;
    }>;
    getAdPlans(): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        type: import("@prisma/client").$Enums.AdType;
        isActive: boolean;
        price: number;
        durationDays: number;
    }[]>;
    purchaseAd(userId: string, shopId: string, planId: string, data: {
        title?: string;
        imageUrl?: string;
        targetUrl?: string;
        productId?: string;
    }): Promise<{
        message: string;
        ad: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            title: string | null;
            type: import("@prisma/client").$Enums.AdType;
            status: import("@prisma/client").$Enums.AdStatus;
            imageUrl: string | null;
            shopId: string;
            productId: string | null;
            planId: string;
            targetUrl: string | null;
            startDate: Date | null;
            endDate: Date | null;
            impressions: number;
            clicks: number;
        };
    }>;
    getActiveAds(type: AdType): Promise<({
        shop: {
            id: string;
            name: string;
            logoUrl: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string | null;
        type: import("@prisma/client").$Enums.AdType;
        status: import("@prisma/client").$Enums.AdStatus;
        imageUrl: string | null;
        shopId: string;
        productId: string | null;
        planId: string;
        targetUrl: string | null;
        startDate: Date | null;
        endDate: Date | null;
        impressions: number;
        clicks: number;
    })[]>;
    recordImpression(adId: string): Promise<void>;
    recordClick(adId: string): Promise<void>;
}
