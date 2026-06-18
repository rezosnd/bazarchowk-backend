import { CashVerificationService } from './cash-verification.service';
import { SubmitCashDto, VerifyCashDto } from './dto/cash-verification.dto';
export declare class CashVerificationController {
    private readonly cashVerificationService;
    constructor(cashVerificationService: CashVerificationService);
    submitCash(user: any, dto: SubmitCashDto): Promise<{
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
    verifyCash(user: any, verificationId: string, dto: VerifyCashDto): Promise<{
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
    getMyHistory(user: any, page?: string, limit?: string): Promise<{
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
    getPendingVerifications(page?: string, limit?: string): Promise<{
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
    getDailyReconciliation(date: string): Promise<{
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
    getShortages(page?: string, limit?: string, status?: string): Promise<{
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
