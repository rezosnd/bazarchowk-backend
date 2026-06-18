import { PrismaService } from '../prisma/prisma.service';
export declare class FraudService {
    private readonly prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    detectMultipleAccounts(ipAddress: string, deviceInfo: string): Promise<boolean>;
    checkFakeOrder(userId: string): Promise<boolean>;
    checkCouponAbuse(userId: string, couponCode: string, ipAddress: string): Promise<boolean>;
    logFraud(data: {
        userId?: string;
        ipAddress?: string;
        deviceInfo?: string;
        fraudType: string;
        riskScore: number;
        description: string;
    }): Promise<void>;
}
