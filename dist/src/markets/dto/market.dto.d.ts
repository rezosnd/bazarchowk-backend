export declare class CreateCountryDto {
    name: string;
    code: string;
}
export declare class CreateStateDto {
    countryId: string;
    name: string;
    code: string;
}
export declare class CreateDistrictDto {
    stateId: string;
    name: string;
}
export declare class CreateCityDto {
    districtId: string;
    name: string;
    pincode?: string;
}
export declare class CreateVillageDto {
    cityId: string;
    name: string;
    pincode: string;
    latitude?: number;
    longitude?: number;
}
export declare class CreateMarketDto {
    villageId: string;
    name: string;
    description?: string;
    latitude: number;
    longitude: number;
    radiusKm?: number;
}
