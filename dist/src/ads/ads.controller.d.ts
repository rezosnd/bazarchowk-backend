import { AdsService } from './ads.service';
import { AdType } from '@prisma/client';
export declare class AdsController {
    private readonly adsService;
    constructor(adsService: AdsService);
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
    recordClick(id: string): Promise<void>;
    recordImpression(id: string): Promise<void>;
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
    purchaseAd(dto: any, user: any): Promise<{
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
    approveAd(id: string): Promise<{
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
}
