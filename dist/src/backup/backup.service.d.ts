import { OnModuleInit } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
export declare class BackupService implements OnModuleInit {
    private readonly prisma;
    private readonly logger;
    private readonly s3;
    private readonly bucket;
    constructor(prisma: PrismaService);
    onModuleInit(): void;
    runScheduledBackup(): Promise<void>;
    performBackup(type: 'AUTO' | 'MANUAL', triggeredBy: string | null): Promise<any>;
    listBackupsFromR2(): Promise<any>;
    getBackupHistory(page?: number, limit?: number): Promise<{
        data: {
            id: string;
            createdAt: Date;
            type: string;
            status: string;
            filename: string;
            storageKey: string;
            storageBucket: string;
            sizeBytes: bigint | null;
            errorMessage: string | null;
            triggeredBy: string | null;
        }[];
        total: number;
        page: number;
        limit: number;
    }>;
}
