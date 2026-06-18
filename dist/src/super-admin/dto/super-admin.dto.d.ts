export declare class PaginationQueryDto {
    page?: number;
    limit?: number;
    search?: string;
}
export declare class ShopFilterDto extends PaginationQueryDto {
    verified?: boolean;
}
export declare class FraudFilterDto extends PaginationQueryDto {
    resolved?: boolean;
}
export declare class RevenueFilterDto {
    startDate: string;
    endDate: string;
    groupBy?: 'day' | 'month';
}
export declare class CreateMarketDto {
    villageId: string;
    name: string;
    description?: string;
    latitude: number;
    longitude: number;
    radiusKm?: number;
}
export declare class UpdateMarketDto {
    name?: string;
    isActive?: boolean;
}
export declare class CreateCityConfigDto {
    name: string;
    state: string;
    slug: string;
    defaultDeliveryFee?: number;
    minOrderAmount?: number;
}
