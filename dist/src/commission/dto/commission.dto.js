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
exports.RevenueReportQueryDto = exports.CalculateCommissionDto = exports.CreateCommissionRuleDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class CreateCommissionRuleDto {
    name;
    scope;
    citySlug;
    categoryId;
    shopId;
    commissionPercent;
    deliveryFeeFixed;
    platformFeePercent;
    featuredShopDailyRate;
    featuredProductDailyRate;
}
exports.CreateCommissionRuleDto = CreateCommissionRuleDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: 'Dhanbad Food Shops - 8%' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCommissionRuleDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['GLOBAL', 'CITY', 'CATEGORY', 'SHOP'] }),
    (0, class_validator_1.IsEnum)(['GLOBAL', 'CITY', 'CATEGORY', 'SHOP']),
    __metadata("design:type", String)
], CreateCommissionRuleDto.prototype, "scope", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'dhanbad' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCommissionRuleDto.prototype, "citySlug", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCommissionRuleDto.prototype, "categoryId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCommissionRuleDto.prototype, "shopId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 5.0, description: 'Commission % of order value' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(50),
    __metadata("design:type", Number)
], CreateCommissionRuleDto.prototype, "commissionPercent", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 20.0, description: 'Fixed delivery fee INR' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], CreateCommissionRuleDto.prototype, "deliveryFeeFixed", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: 2.0, description: 'Platform convenience fee %' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(10),
    __metadata("design:type", Number)
], CreateCommissionRuleDto.prototype, "platformFeePercent", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 100.0 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateCommissionRuleDto.prototype, "featuredShopDailyRate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 50.0 }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateCommissionRuleDto.prototype, "featuredProductDailyRate", void 0);
class CalculateCommissionDto {
    orderId;
    shopId;
    orderAmount;
    ruleId;
}
exports.CalculateCommissionDto = CalculateCommissionDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CalculateCommissionDto.prototype, "orderId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CalculateCommissionDto.prototype, "shopId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CalculateCommissionDto.prototype, "orderAmount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'If not provided, best-matching rule is auto-selected' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CalculateCommissionDto.prototype, "ruleId", void 0);
class RevenueReportQueryDto {
    startDate;
    endDate;
    groupBy;
    citySlug;
}
exports.RevenueReportQueryDto = RevenueReportQueryDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO date string' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RevenueReportQueryDto.prototype, "startDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO date string' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RevenueReportQueryDto.prototype, "endDate", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: ['GLOBAL', 'CITY', 'SHOP'] }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(['GLOBAL', 'CITY', 'SHOP']),
    __metadata("design:type", String)
], RevenueReportQueryDto.prototype, "groupBy", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RevenueReportQueryDto.prototype, "citySlug", void 0);
//# sourceMappingURL=commission.dto.js.map