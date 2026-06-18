import { LoyaltyService } from './loyalty.service';
import { RedeemPointsDto } from './dto/redeem-points.dto';
export declare class LoyaltyController {
    private readonly loyaltyService;
    constructor(loyaltyService: LoyaltyService);
    getLoyaltyAccount(user: any): Promise<{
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
    redeemPoints(dto: RedeemPointsDto, user: any): Promise<{
        message: string;
    }>;
    applyReferral(code: string, user: any): Promise<{
        message: string;
    }>;
}
