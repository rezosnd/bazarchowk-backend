import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { TransactionReason } from '@prisma/client';
export declare class WalletService {
    private readonly prisma;
    private readonly notifications;
    constructor(prisma: PrismaService, notifications: NotificationsService);
    getWallet(userId: string): Promise<{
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
    credit(userId: string, amount: number, reason: TransactionReason, description?: string, referenceId?: string): Promise<{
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
    debit(userId: string, amount: number, reason: TransactionReason, description?: string, referenceId?: string): Promise<{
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
