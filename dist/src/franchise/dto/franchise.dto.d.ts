export declare class CreateDistrictAdminDto {
    userId: string;
    districtName: string;
    state: string;
}
export declare class CreateMarketAdminDto {
    userId: string;
    marketName: string;
    coverageArea: string;
    districtAdminId?: string;
}
export declare class AssignTerritoryDto {
    citySlug: string;
    marketArea: string;
    centerLat?: number;
    centerLon?: number;
    radiusKm?: number;
}
export declare class UpdatePermissionsDto {
    canVerifyShops?: boolean;
    canManageRiders?: boolean;
    canViewRevenue?: boolean;
    canSettlePayments?: boolean;
    canManageAds?: boolean;
    canBanUsers?: boolean;
    canViewFraudLogs?: boolean;
}
