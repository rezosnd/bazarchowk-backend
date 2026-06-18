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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CityService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const cache_service_1 = require("../cache/cache.service");
let CityService = class CityService {
    prisma;
    cache;
    constructor(prisma, cache) {
        this.prisma = prisma;
        this.cache = cache;
    }
    async getActiveCities() {
        const cacheKey = 'cities:active';
        const cached = await this.cache.get(cacheKey);
        if (cached)
            return cached;
        const cities = await this.prisma.cityConfig.findMany({
            where: { isActive: true },
            orderBy: { name: 'asc' },
            select: {
                id: true, name: true, state: true, slug: true,
                isLaunched: true, defaultDeliveryFee: true,
                minOrderAmount: true, latitude: true, longitude: true,
                radiusKm: true, languages: true,
            },
        });
        await this.cache.set(cacheKey, cities, 300000);
        return cities;
    }
    async getCityBySlug(slug) {
        const cacheKey = `city:${slug}`;
        const cached = await this.cache.get(cacheKey);
        if (cached)
            return cached;
        const city = await this.prisma.cityConfig.findUnique({
            where: { slug },
            include: {
                promotions: {
                    where: { isActive: true, OR: [{ endDate: null }, { endDate: { gte: new Date() } }] },
                },
            },
        });
        if (!city)
            throw new common_1.NotFoundException(`City '${slug}' not found or not operational`);
        await this.cache.set(cacheKey, city, 300000);
        return city;
    }
    async createCity(dto) {
        const city = await this.prisma.cityConfig.create({ data: dto });
        await this.cache.del('cities:active');
        return city;
    }
    async updateCity(id, dto) {
        const city = await this.prisma.cityConfig.findUnique({ where: { id } });
        if (!city)
            throw new common_1.NotFoundException('City config not found');
        const updated = await this.prisma.cityConfig.update({ where: { id }, data: dto });
        await this.cache.del('cities:active');
        await this.cache.del(`city:${city.slug}`);
        return updated;
    }
    async getAllCitiesAdmin() {
        return this.prisma.cityConfig.findMany({
            orderBy: { createdAt: 'desc' },
            include: { _count: { select: { promotions: true } } },
        });
    }
    async addPromotion(cityId, dto) {
        const city = await this.prisma.cityConfig.findUnique({ where: { id: cityId } });
        if (!city)
            throw new common_1.NotFoundException('City not found');
        const promo = await this.prisma.regionalPromotion.create({
            data: { ...dto, cityConfigId: cityId },
        });
        await this.cache.del(`city:${city.slug}`);
        return promo;
    }
    async validateCoupon(couponCode, citySlug, orderAmount) {
        const promo = await this.prisma.regionalPromotion.findUnique({
            where: { couponCode },
            include: { city: true },
        });
        if (!promo || !promo.isActive)
            return { valid: false, reason: 'Invalid or expired coupon' };
        if (promo.city.slug !== citySlug)
            return { valid: false, reason: 'Coupon not valid in this city' };
        if (promo.endDate && promo.endDate < new Date())
            return { valid: false, reason: 'Coupon has expired' };
        if (promo.maxUses && promo.usedCount >= promo.maxUses)
            return { valid: false, reason: 'Coupon usage limit reached' };
        if (promo.minOrderAmt && orderAmount < promo.minOrderAmt) {
            return { valid: false, reason: `Minimum order amount ₹${promo.minOrderAmt} required` };
        }
        const discount = promo.discountType === 'PERCENT'
            ? (orderAmount * promo.discountValue) / 100
            : promo.discountValue;
        return {
            valid: true,
            promoId: promo.id,
            discountAmount: Math.min(discount, orderAmount),
            discountType: promo.discountType,
        };
    }
};
exports.CityService = CityService;
exports.CityService = CityService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        cache_service_1.GlobalCacheService])
], CityService);
//# sourceMappingURL=city.service.js.map