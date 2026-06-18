import { WalletService } from './wallet.service';
import { AddFundsDto } from './dto/add-funds.dto';
export declare class WalletController {
    private readonly walletService;
    constructor(walletService: WalletService);
    getWallet(user: any): Promise<{
        transactions: {
            id: string;
            createdAt: Date;
            type: import("@prisma/client").$Enums.TransactionType;
            description: string | null;
            reason: import("@prisma/client").$Enums.TransactionReason;
            referenceId: string | null;
            amount: number;
            walletId: string;
            balanceAfter: number;
        }[];
    } & {
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        isActive: boolean;
        currency: string;
        balance: number;
    }>;
    deposit(dto: AddFundsDto, user: any): Promise<{
        id: string;
        createdAt: Date;
        type: import("@prisma/client").$Enums.TransactionType;
        description: string | null;
        reason: import("@prisma/client").$Enums.TransactionReason;
        referenceId: string | null;
        amount: number;
        walletId: string;
        balanceAfter: number;
    }>;
}
