export declare class RecordLoginDto {
    ipAddress?: string;
    userAgent?: string;
    deviceOs?: string;
}
export declare class RecordSearchDto {
    query: string;
    filters?: string;
    results?: number;
}
export declare class RecordActivityDto {
    actionType: string;
    entityId?: string;
    metadata?: string;
}
