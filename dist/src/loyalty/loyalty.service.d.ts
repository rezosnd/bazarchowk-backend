import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { WalletService } from '../wallet/wallet.service';
import { LoyaltyReason } from '@prisma/client';
export declare class LoyaltyService {
    private readonly prisma;
    private readonly notifications;
    private readonly wallet;
    private readonly POINTS_TO_INR_RATIO;
    private readonly REFERRAL_BONUS_POINTS;
    constructor(prisma: PrismaService, notifications: NotificationsService, wallet: WalletService);
    getLoyaltyAccount(userId: string): Promise<{
        referralCode: string | undefined;
        transactions: {
            id: string;
            createdAt: Date;
            type: import("@prisma/client").$Enums.LoyaltyTransactionType;
            description: string | null;
            reason: import("@prisma/client").$Enums.LoyaltyReason;
            referenceId: string | null;
            points: number;
            accountId: string;
        }[];
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        points: number;
    }>;
    addPoints(userId: string, points: number, reason: LoyaltyReason, description?: string, referenceId?: string): Promise<{
        id: string;
        createdAt: Date;
        type: import("@prisma/client").$Enums.LoyaltyTransactionType;
        description: string | null;
        reason: import("@prisma/client").$Enums.LoyaltyReason;
        referenceId: string | null;
        points: number;
        accountId: string;
    }>;
    redeemPoints(userId: string, pointsToRedeem: number): Promise<{
        message: string;
    }>;
    processReferral(newUserId: string, referralCode: string): Promise<{
        message: string;
    }>;
}
