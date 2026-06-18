export declare class CreateShopTimingDto {
    dayOfWeek: number;
    openTime: string;
    closeTime: string;
    isClosed?: boolean;
}
export declare class BulkUpdateTimingsDto {
    timings: CreateShopTimingDto[];
}
export declare class CreateShopHolidayDto {
    date: string;
    reason?: string;
}
