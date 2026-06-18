import { MarketsService } from './markets.service';
import { CreateCountryDto, CreateStateDto, CreateDistrictDto, CreateCityDto, CreateVillageDto, CreateMarketDto } from './dto/market.dto';
export declare class MarketsController {
    private readonly marketsService;
    constructor(marketsService: MarketsService);
    createCountry(dto: CreateCountryDto): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        isActive: boolean;
        code: string;
    }>;
    getCountries(): Promise<({
        states: {
            id: string;
            createdAt: Date;
            name: string;
            isActive: boolean;
            code: string;
            countryId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        name: string;
        isActive: boolean;
        code: string;
    })[]>;
    createState(dto: CreateStateDto): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        isActive: boolean;
        code: string;
        countryId: string;
    }>;
    getStatesByCountry(countryId: string): Promise<({
        districts: {
            id: string;
            createdAt: Date;
            name: string;
            isActive: boolean;
            stateId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        name: string;
        isActive: boolean;
        code: string;
        countryId: string;
    })[]>;
    createDistrict(dto: CreateDistrictDto): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        isActive: boolean;
        stateId: string;
    }>;
    getDistrictsByState(stateId: string): Promise<({
        cities: {
            id: string;
            createdAt: Date;
            name: string;
            isActive: boolean;
            pincode: string | null;
            districtId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        name: string;
        isActive: boolean;
        stateId: string;
    })[]>;
    createCity(dto: CreateCityDto): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        isActive: boolean;
        pincode: string | null;
        districtId: string;
    }>;
    getCitiesByDistrict(districtId: string): Promise<({
        villages: {
            id: string;
            createdAt: Date;
            name: string;
            isActive: boolean;
            pincode: string;
            latitude: number | null;
            longitude: number | null;
            cityId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        name: string;
        isActive: boolean;
        pincode: string | null;
        districtId: string;
    })[]>;
    createVillage(dto: CreateVillageDto): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        isActive: boolean;
        pincode: string;
        latitude: number | null;
        longitude: number | null;
        cityId: string;
    }>;
    getVillagesByCity(cityId: string): Promise<({
        markets: {
            id: string;
            createdAt: Date;
            name: string;
            description: string | null;
            isActive: boolean;
            latitude: number;
            longitude: number;
            villageId: string;
            radiusKm: number;
        }[];
    } & {
        id: string;
        createdAt: Date;
        name: string;
        isActive: boolean;
        pincode: string;
        latitude: number | null;
        longitude: number | null;
        cityId: string;
    })[]>;
    createMarket(dto: CreateMarketDto): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        description: string | null;
        isActive: boolean;
        latitude: number;
        longitude: number;
        villageId: string;
        radiusKm: number;
    }>;
    getMarketsByVillage(villageId: string): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        description: string | null;
        isActive: boolean;
        latitude: number;
        longitude: number;
        villageId: string;
        radiusKm: number;
    }[]>;
    getMarketDetails(id: string): Promise<{
        village: {
            city: {
                district: {
                    state: {
                        country: {
                            id: string;
                            createdAt: Date;
                            name: string;
                            isActive: boolean;
                            code: string;
                        };
                    } & {
                        id: string;
                        createdAt: Date;
                        name: string;
                        isActive: boolean;
                        code: string;
                        countryId: string;
                    };
                } & {
                    id: string;
                    createdAt: Date;
                    name: string;
                    isActive: boolean;
                    stateId: string;
                };
            } & {
                id: string;
                createdAt: Date;
                name: string;
                isActive: boolean;
                pincode: string | null;
                districtId: string;
            };
        } & {
            id: string;
            createdAt: Date;
            name: string;
            isActive: boolean;
            pincode: string;
            latitude: number | null;
            longitude: number | null;
            cityId: string;
        };
    } & {
        id: string;
        createdAt: Date;
        name: string;
        description: string | null;
        isActive: boolean;
        latitude: number;
        longitude: number;
        villageId: string;
        radiusKm: number;
    }>;
}
