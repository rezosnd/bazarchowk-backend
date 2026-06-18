import { AuditService } from './audit.service';
export declare class AuditController {
    private readonly auditService;
    constructor(auditService: AuditService);
    getAuditLogs(entity?: string, action?: string, actorId?: string, limit?: number, offset?: number): Promise<{
        id: string;
        createdAt: Date;
        ipAddress: string | null;
        action: string;
        entityId: string;
        userAgent: string | null;
        entity: string;
        actorId: string | null;
        oldValue: string | null;
        newValue: string | null;
    }[]>;
    getEntityHistory(entity: string, entityId: string): Promise<{
        id: string;
        createdAt: Date;
        ipAddress: string | null;
        action: string;
        entityId: string;
        userAgent: string | null;
        entity: string;
        actorId: string | null;
        oldValue: string | null;
        newValue: string | null;
    }[]>;
}
