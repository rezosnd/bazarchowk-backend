export declare class CreateCityDto {
    name: string;
    state: string;
    slug: string;
    defaultDeliveryFee?: number;
    minOrderAmount?: number;
    platformFeePercent?: number;
    taxPercent?: number;
    latitude?: number;
    longitude?: number;
    radiusKm?: number;
    languages?: string;
}
export declare class UpdateCityDto {
    isActive?: boolean;
    isLaunched?: boolean;
    defaultDeliveryFee?: number;
    minOrderAmount?: number;
    platformFeePercent?: number;
    taxPercent?: number;
}
export declare class CreateRegionalPromotionDto {
    title: string;
    description?: string;
    discountType: string;
    discountValue: number;
    couponCode?: string;
    maxUses?: number;
    minOrderAmt?: number;
    startDate?: Date;
    endDate?: Date;
}
