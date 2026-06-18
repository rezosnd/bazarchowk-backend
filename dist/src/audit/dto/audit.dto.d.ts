export declare class CreateAuditLogDto {
    action: string;
    entity: string;
    entityId: string;
    actorId?: string;
    oldValue?: string;
    newValue?: string;
    ipAddress?: string;
    userAgent?: string;
}
