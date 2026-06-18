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
exports.SearchService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const search_dto_1 = require("./dto/search.dto");
let SearchService = class SearchService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async search(searchQuery) {
        const { query, type = search_dto_1.SearchType.ALL, limit = 10, offset = 0, city } = searchQuery;
        const formattedQuery = query.trim().split(/\s+/).join(' | ');
        let products = [];
        let shops = [];
        let services = [];
        const shopConditions = { isActive: true };
        if (city) {
            shopConditions.city = { equals: city, mode: 'insensitive' };
        }
        if (type === search_dto_1.SearchType.ALL || type === search_dto_1.SearchType.PRODUCTS) {
            products = await this.prisma.product.findMany({
                where: {
                    isPublished: true,
                    shop: shopConditions,
                    OR: [
                        { name: { search: formattedQuery } },
                        { description: { search: formattedQuery } },
                        { searchTerms: { search: formattedQuery } },
                        { name: { contains: query, mode: 'insensitive' } },
                    ],
                },
                include: {
                    shop: { select: { id: true, name: true, city: true, deliveryRadius: true, latitude: true, longitude: true } },
                    images: { where: { isPrimary: true }, take: 1 },
                    variants: true,
                },
                take: Number(limit),
                skip: Number(offset),
            });
        }
        if (type === search_dto_1.SearchType.ALL || type === search_dto_1.SearchType.SHOPS) {
            shops = await this.prisma.shop.findMany({
                where: {
                    ...shopConditions,
                    OR: [
                        { name: { search: formattedQuery } },
                        { description: { search: formattedQuery } },
                        { name: { contains: query, mode: 'insensitive' } },
                    ],
                },
                take: Number(limit),
                skip: Number(offset),
            });
        }
        if (type === search_dto_1.SearchType.ALL || type === search_dto_1.SearchType.SERVICES) {
            services = await this.prisma.serviceOffering.findMany({
                where: {
                    isActive: true,
                    shop: shopConditions,
                    OR: [
                        { name: { search: formattedQuery } },
                        { description: { search: formattedQuery } },
                        { name: { contains: query, mode: 'insensitive' } },
                    ],
                },
                include: {
                    shop: { select: { id: true, name: true, city: true, deliveryRadius: true, latitude: true, longitude: true } },
                },
                take: Number(limit),
                skip: Number(offset),
            });
        }
        if (searchQuery.latitude && searchQuery.longitude) {
            const { latitude, longitude, radius = 5 } = searchQuery;
            const isWithinRadius = (lat1, lon1, lat2, lon2, rad) => {
                const R = 6371;
                const dLat = (lat2 - lat1) * Math.PI / 180;
                const dLon = (lon2 - lon1) * Math.PI / 180;
                const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
                        Math.sin(dLon / 2) * Math.sin(dLon / 2);
                const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
                return R * c <= rad;
            };
            if (shops.length > 0) {
                shops = shops.filter(shop => isWithinRadius(latitude, longitude, shop.latitude, shop.longitude, Math.max(radius, shop.deliveryRadius || 5)));
            }
            if (products.length > 0) {
                products = products.filter(product => isWithinRadius(latitude, longitude, product.shop.latitude, product.shop.longitude, Math.max(radius, product.shop.deliveryRadius || 5)));
            }
            if (services.length > 0) {
                services = services.filter(service => isWithinRadius(latitude, longitude, service.shop.latitude, service.shop.longitude, Math.max(radius, service.shop.deliveryRadius || 5)));
            }
        }
        return {
            query,
            results: {
                products,
                shops,
                services,
            },
            pagination: {
                limit,
                offset,
            }
        };
    }
};
exports.SearchService = SearchService;
exports.SearchService = SearchService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SearchService);
//# sourceMappingURL=search.service.js.map