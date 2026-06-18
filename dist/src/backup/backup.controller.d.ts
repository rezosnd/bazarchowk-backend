import { BackupService } from './backup.service';
export declare class BackupController {
    private readonly backupService;
    constructor(backupService: BackupService);
    triggerManualBackup(user: any): Promise<any>;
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
    listR2Backups(): Promise<any>;
}
