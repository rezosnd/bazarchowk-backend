export declare enum SearchType {
    ALL = "ALL",
    PRODUCTS = "PRODUCTS",
    SHOPS = "SHOPS",
    SERVICES = "SERVICES"
}
export declare class SearchQueryDto {
    query: string;
    type?: SearchType;
    city?: string;
    latitude?: number;
    longitude?: number;
    radius?: number;
    limit?: number;
    offset?: number;
}
