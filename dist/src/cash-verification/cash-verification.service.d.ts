import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { FinanceService } from '../finance/finance.service';
import { SubmitCashDto, VerifyCashDto } from './dto/cash-verification.dto';
export declare class CashVerificationService {
    private readonly prisma;
    private readonly notificationsService;
    private readonly financeService;
    private readonly logger;
    constructor(prisma: PrismaService, notificationsService: NotificationsService, financeService: FinanceService);
    private calculateExpectedAmount;
    submitCash(riderId: string, dto: SubmitCashDto): Promise<{
        id: string;
        updatedAt: Date;
        status: string;
        date: Date;
        riderId: string;
        currency: string;
        marketAdminId: string | null;
        submittedAmount: number;
        verifiedAmount: number | null;
        expectedAmount: number;
        discrepancy: number | null;
    }>;
    verifyCash(adminId: string, verificationId: string, dto: VerifyCashDto): Promise<{
        verification: {
            id: string;
            updatedAt: Date;
            status: string;
            date: Date;
            riderId: string;
            currency: string;
            marketAdminId: string | null;
            submittedAmount: number;
            verifiedAmount: number | null;
            expectedAmount: number;
            discrepancy: number | null;
        };
        receipt: {
            id: string;
            createdAt: Date;
            riderId: string;
            amount: number;
            currency: string;
            receiptNumber: string;
            verificationId: string;
        };
    }>;
    getRiderHistory(riderId: string, page?: number, limit?: number): Promise<{
        data: ({
            receipt: {
                id: string;
                createdAt: Date;
                riderId: string;
                amount: number;
                currency: string;
                receiptNumber: string;
                verificationId: string;
            } | null;
        } & {
            id: string;
            updatedAt: Date;
            status: string;
            date: Date;
            riderId: string;
            currency: string;
            marketAdminId: string | null;
            submittedAmount: number;
            verifiedAmount: number | null;
            expectedAmount: number;
            discrepancy: number | null;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    getPendingVerifications(page?: number, limit?: number): Promise<{
        data: ({
            rider: {
                firstName: string | null;
                lastName: string | null;
                phone: string | null;
            };
        } & {
            id: string;
            updatedAt: Date;
            status: string;
            date: Date;
            riderId: string;
            currency: string;
            marketAdminId: string | null;
            submittedAmount: number;
            verifiedAmount: number | null;
            expectedAmount: number;
            discrepancy: number | null;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    generateDailyReconciliationReport(dateString: string): Promise<{
        date: Date;
        summary: {
            totalVerifications: number;
            totalExpected: number;
            totalVerified: number;
            totalShortage: number;
            totalExcess: number;
        };
        verifications: ({
            marketAdmin: {
                firstName: string | null;
                lastName: string | null;
            } | null;
            rider: {
                firstName: string | null;
                lastName: string | null;
                phone: string | null;
            };
        } & {
            id: string;
            updatedAt: Date;
            status: string;
            date: Date;
            riderId: string;
            currency: string;
            marketAdminId: string | null;
            submittedAmount: number;
            verifiedAmount: number | null;
            expectedAmount: number;
            discrepancy: number | null;
        })[];
    }>;
    getShortages(page?: number, limit?: number, status?: string): Promise<{
        data: ({
            rider: {
                firstName: string | null;
                lastName: string | null;
                phone: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: string;
            reason: string | null;
            riderId: string;
            currency: string;
            verificationId: string;
            shortageAmount: number;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
}
