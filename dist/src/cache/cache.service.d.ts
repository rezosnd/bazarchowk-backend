import type { Cache } from 'cache-manager';
export declare class GlobalCacheService {
    private readonly cacheManager;
    private readonly logger;
    constructor(cacheManager: Cache);
    get<T>(key: string): Promise<T | undefined>;
    set(key: string, value: any, ttlMs?: number): Promise<void>;
    del(key: string): Promise<void>;
    getHomeFeed(cityId: string): Promise<unknown>;
    setHomeFeed(cityId: string, data: any): Promise<void>;
    invalidateShop(shopId: string): Promise<void>;
    invalidateProduct(productId: string): Promise<void>;
    clearSearchCache(): Promise<void>;
}
