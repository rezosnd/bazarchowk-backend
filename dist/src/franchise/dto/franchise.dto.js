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
exports.UpdatePermissionsDto = exports.AssignTerritoryDto = exports.CreateMarketAdminDto = exports.CreateDistrictAdminDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class CreateDistrictAdminDto {
    userId;
    districtName;
    state;
}
exports.CreateDistrictAdminDto = CreateDistrictAdminDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User ID to promote as District Admin' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDistrictAdminDto.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Dhanbad District' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDistrictAdminDto.prototype, "districtName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Jharkhand' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateDistrictAdminDto.prototype, "state", void 0);
class CreateMarketAdminDto {
    userId;
    marketName;
    coverageArea;
    districtAdminId;
}
exports.CreateMarketAdminDto = CreateMarketAdminDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'User ID to promote as Market Admin' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateMarketAdminDto.prototype, "userId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Dhanbad City Market' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateMarketAdminDto.prototype, "marketName", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Covers Hirapur, Bank More, Saraidhela' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateMarketAdminDto.prototype, "coverageArea", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Optional District Admin ID to assign this market admin under' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateMarketAdminDto.prototype, "districtAdminId", void 0);
class AssignTerritoryDto {
    citySlug;
    marketArea;
    centerLat;
    centerLon;
    radiusKm;
}
exports.AssignTerritoryDto = AssignTerritoryDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'dhanbad' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AssignTerritoryDto.prototype, "citySlug", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Bank More Market' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], AssignTerritoryDto.prototype, "marketArea", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 23.7996 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], AssignTerritoryDto.prototype, "centerLat", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 86.4304 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], AssignTerritoryDto.prototype, "centerLon", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: 5.0 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], AssignTerritoryDto.prototype, "radiusKm", void 0);
class UpdatePermissionsDto {
    canVerifyShops;
    canManageRiders;
    canViewRevenue;
    canSettlePayments;
    canManageAds;
    canBanUsers;
    canViewFraudLogs;
}
exports.UpdatePermissionsDto = UpdatePermissionsDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdatePermissionsDto.prototype, "canVerifyShops", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdatePermissionsDto.prototype, "canManageRiders", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdatePermissionsDto.prototype, "canViewRevenue", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdatePermissionsDto.prototype, "canSettlePayments", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdatePermissionsDto.prototype, "canManageAds", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdatePermissionsDto.prototype, "canBanUsers", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsBoolean)(),
    __metadata("design:type", Boolean)
], UpdatePermissionsDto.prototype, "canViewFraudLogs", void 0);
//# sourceMappingURL=franchise.dto.js.map