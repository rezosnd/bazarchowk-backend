import { PrismaService } from '../prisma/prisma.service';
export declare class DeliveryRulesController {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getRules(marketId: string): Promise<{
        id: string;
        updatedAt: Date;
        marketId: string;
        tier1MaxKm: number;
        tier1Fee: number;
        tier2MaxKm: number;
        tier2Fee: number;
        tier3MaxKm: number;
        tier3Fee: number;
        maxRadiusKm: number;
    }>;
    updateRules(marketId: string, data: any): Promise<{
        id: string;
        updatedAt: Date;
        marketId: string;
        tier1MaxKm: number;
        tier1Fee: number;
        tier2MaxKm: number;
        tier2Fee: number;
        tier3MaxKm: number;
        tier3Fee: number;
        maxRadiusKm: number;
    }>;
}
