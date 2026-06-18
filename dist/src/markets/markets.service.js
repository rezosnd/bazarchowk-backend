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
exports.MarketsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let MarketsService = class MarketsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createCountry(dto) {
        return this.prisma.country.create({ data: dto });
    }
    async getCountries() {
        return this.prisma.country.findMany({ include: { states: true } });
    }
    async createState(dto) {
        return this.prisma.state.create({ data: dto });
    }
    async getStatesByCountry(countryId) {
        return this.prisma.state.findMany({
            where: { countryId },
            include: { districts: true }
        });
    }
    async createDistrict(dto) {
        return this.prisma.district.create({ data: dto });
    }
    async getDistrictsByState(stateId) {
        return this.prisma.district.findMany({
            where: { stateId },
            include: { cities: true }
        });
    }
    async createCity(dto) {
        return this.prisma.city.create({ data: dto });
    }
    async getCitiesByDistrict(districtId) {
        return this.prisma.city.findMany({
            where: { districtId },
            include: { villages: true }
        });
    }
    async createVillage(dto) {
        return this.prisma.village.create({ data: dto });
    }
    async getVillagesByCity(cityId) {
        return this.prisma.village.findMany({
            where: { cityId },
            include: { markets: true }
        });
    }
    async createMarket(dto) {
        return this.prisma.market.create({ data: dto });
    }
    async getMarketsByVillage(villageId) {
        return this.prisma.market.findMany({ where: { villageId } });
    }
    async getMarketDetails(id) {
        const market = await this.prisma.market.findUnique({
            where: { id },
            include: {
                village: {
                    include: {
                        city: {
                            include: {
                                district: {
                                    include: {
                                        state: {
                                            include: { country: true }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
            }
        });
        if (!market)
            throw new common_1.NotFoundException('Market not found');
        return market;
    }
};
exports.MarketsService = MarketsService;
exports.MarketsService = MarketsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MarketsService);
//# sourceMappingURL=markets.service.js.map