import { CityService } from './city.service';
import { CreateCityDto, UpdateCityDto, CreateRegionalPromotionDto } from './dto/city.dto';
export declare class CityController {
    private readonly cityService;
    constructor(cityService: CityService);
    getActiveCities(): Promise<{}>;
    validateCouponGet(couponCode: string, citySlug: string, orderAmount: number): Promise<{
        valid: boolean;
        reason: string;
        promoId?: undefined;
        discountAmount?: undefined;
        discountType?: undefined;
    } | {
        valid: boolean;
        promoId: string;
        discountAmount: number;
        discountType: string;
        reason?: undefined;
    }>;
    getCityBySlug(slug: string): Promise<{}>;
    getAllCitiesAdmin(): Promise<({
        _count: {
            promotions: number;
        };
    } & {
        state: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        isActive: boolean;
        latitude: number | null;
        longitude: number | null;
        currency: string;
        radiusKm: number;
        slug: string;
        defaultDeliveryFee: number;
        minOrderAmount: number;
        platformFeePercent: number;
        taxPercent: number;
        languages: string;
        isLaunched: boolean;
        timezone: string;
    })[]>;
    createCity(dto: CreateCityDto): Promise<{
        state: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        isActive: boolean;
        latitude: number | null;
        longitude: number | null;
        currency: string;
        radiusKm: number;
        slug: string;
        defaultDeliveryFee: number;
        minOrderAmount: number;
        platformFeePercent: number;
        taxPercent: number;
        languages: string;
        isLaunched: boolean;
        timezone: string;
    }>;
    updateCity(id: string, dto: UpdateCityDto): Promise<{
        state: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        isActive: boolean;
        latitude: number | null;
        longitude: number | null;
        currency: string;
        radiusKm: number;
        slug: string;
        defaultDeliveryFee: number;
        minOrderAmount: number;
        platformFeePercent: number;
        taxPercent: number;
        languages: string;
        isLaunched: boolean;
        timezone: string;
    }>;
    addPromotion(cityId: string, dto: CreateRegionalPromotionDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        description: string | null;
        isActive: boolean;
        startDate: Date | null;
        endDate: Date | null;
        discountType: string;
        discountValue: number;
        usedCount: number;
        couponCode: string | null;
        maxUses: number | null;
        minOrderAmt: number | null;
        cityConfigId: string;
    }>;
}
