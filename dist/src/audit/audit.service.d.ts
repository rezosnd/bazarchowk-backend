import { PrismaService } from '../prisma/prisma.service';
import { CreateAuditLogDto } from './dto/audit.dto';
export declare class AuditService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    logAction(dto: CreateAuditLogDto): Promise<{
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
    }>;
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
