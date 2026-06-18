"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var GlobalCacheService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GlobalCacheService = void 0;
const common_1 = require("@nestjs/common");
const cache_manager_1 = require("@nestjs/cache-manager");
let GlobalCacheService = GlobalCacheService_1 = class GlobalCacheService {
    cacheManager;
    logger = new common_1.Logger(GlobalCacheService_1.name);
    constructor(cacheManager) {
        this.cacheManager = cacheManager;
    }
    async get(key) {
        return this.cacheManager.get(key);
    }
    async set(key, value, ttlMs) {
        await this.cacheManager.set(key, value, ttlMs);
    }
    async del(key) {
        await this.cacheManager.del(key);
    }
    async getHomeFeed(cityId) {
        return this.get(`home:feed:${cityId}`);
    }
    async setHomeFeed(cityId, data) {
        await this.set(`home:feed:${cityId}`, data, 600000);
    }
    async invalidateShop(shopId) {
        this.logger.log(`Invalidating Cache for Shop: ${shopId}`);
        await this.del(`shop:${shopId}`);
        await this.del(`shop:${shopId}:inventory`);
    }
    async invalidateProduct(productId) {
        this.logger.log(`Invalidating Cache for Product: ${productId}`);
        await this.del(`product:${productId}`);
    }
    async clearSearchCache() {
        this.logger.log(`Clearing all Search Caches`);
    }
};
exports.GlobalCacheService = GlobalCacheService;
exports.GlobalCacheService = GlobalCacheService = GlobalCacheService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(cache_manager_1.CACHE_MANAGER)),
    __metadata("design:paramtypes", [Object])
], GlobalCacheService);
//# sourceMappingURL=cache.service.js.map