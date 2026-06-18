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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MarketsController = void 0;
const common_1 = require("@nestjs/common");
const markets_service_1 = require("./markets.service");
const market_dto_1 = require("./dto/market.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const swagger_1 = require("@nestjs/swagger");
let MarketsController = class MarketsController {
    marketsService;
    constructor(marketsService) {
        this.marketsService = marketsService;
    }
    createCountry(dto) {
        return this.marketsService.createCountry(dto);
    }
    getCountries() {
        return this.marketsService.getCountries();
    }
    createState(dto) {
        return this.marketsService.createState(dto);
    }
    getStatesByCountry(countryId) {
        return this.marketsService.getStatesByCountry(countryId);
    }
    createDistrict(dto) {
        return this.marketsService.createDistrict(dto);
    }
    getDistrictsByState(stateId) {
        return this.marketsService.getDistrictsByState(stateId);
    }
    createCity(dto) {
        return this.marketsService.createCity(dto);
    }
    getCitiesByDistrict(districtId) {
        return this.marketsService.getCitiesByDistrict(districtId);
    }
    createVillage(dto) {
        return this.marketsService.createVillage(dto);
    }
    getVillagesByCity(cityId) {
        return this.marketsService.getVillagesByCity(cityId);
    }
    createMarket(dto) {
        return this.marketsService.createMarket(dto);
    }
    getMarketsByVillage(villageId) {
        return this.marketsService.getMarketsByVillage(villageId);
    }
    getMarketDetails(id) {
        return this.marketsService.getMarketDetails(id);
    }
};
exports.MarketsController = MarketsController;
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Post)('countries'),
    (0, swagger_1.ApiOperation)({ summary: 'Create Country' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [market_dto_1.CreateCountryDto]),
    __metadata("design:returntype", void 0)
], MarketsController.prototype, "createCountry", null);
__decorate([
    (0, common_1.Get)('countries'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all countries' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], MarketsController.prototype, "getCountries", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Post)('states'),
    (0, swagger_1.ApiOperation)({ summary: 'Create State' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [market_dto_1.CreateStateDto]),
    __metadata("design:returntype", void 0)
], MarketsController.prototype, "createState", null);
__decorate([
    (0, common_1.Get)('countries/:countryId/states'),
    (0, swagger_1.ApiOperation)({ summary: 'Get states by country' }),
    __param(0, (0, common_1.Param)('countryId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MarketsController.prototype, "getStatesByCountry", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Post)('districts'),
    (0, swagger_1.ApiOperation)({ summary: 'Create District' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [market_dto_1.CreateDistrictDto]),
    __metadata("design:returntype", void 0)
], MarketsController.prototype, "createDistrict", null);
__decorate([
    (0, common_1.Get)('states/:stateId/districts'),
    (0, swagger_1.ApiOperation)({ summary: 'Get districts by state' }),
    __param(0, (0, common_1.Param)('stateId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MarketsController.prototype, "getDistrictsByState", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Post)('cities'),
    (0, swagger_1.ApiOperation)({ summary: 'Create City' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [market_dto_1.CreateCityDto]),
    __metadata("design:returntype", void 0)
], MarketsController.prototype, "createCity", null);
__decorate([
    (0, common_1.Get)('districts/:districtId/cities'),
    (0, swagger_1.ApiOperation)({ summary: 'Get cities by district' }),
    __param(0, (0, common_1.Param)('districtId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MarketsController.prototype, "getCitiesByDistrict", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Post)('villages'),
    (0, swagger_1.ApiOperation)({ summary: 'Create Village' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [market_dto_1.CreateVillageDto]),
    __metadata("design:returntype", void 0)
], MarketsController.prototype, "createVillage", null);
__decorate([
    (0, common_1.Get)('cities/:cityId/villages'),
    (0, swagger_1.ApiOperation)({ summary: 'Get villages by city' }),
    __param(0, (0, common_1.Param)('cityId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MarketsController.prototype, "getVillagesByCity", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Post)('market-nodes'),
    (0, swagger_1.ApiOperation)({ summary: 'Create Market Node' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [market_dto_1.CreateMarketDto]),
    __metadata("design:returntype", void 0)
], MarketsController.prototype, "createMarket", null);
__decorate([
    (0, common_1.Get)('villages/:villageId/markets'),
    (0, swagger_1.ApiOperation)({ summary: 'Get markets by village' }),
    __param(0, (0, common_1.Param)('villageId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MarketsController.prototype, "getMarketsByVillage", null);
__decorate([
    (0, common_1.Get)('market-nodes/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get full market details' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], MarketsController.prototype, "getMarketDetails", null);
exports.MarketsController = MarketsController = __decorate([
    (0, swagger_1.ApiTags)('Market & Location Management'),
    (0, common_1.Controller)('markets'),
    __metadata("design:paramtypes", [markets_service_1.MarketsService])
], MarketsController);
//# sourceMappingURL=markets.controller.js.map