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
exports.CreateShopHolidayDto = exports.BulkUpdateTimingsDto = exports.CreateShopTimingDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
const class_transformer_1 = require("class-transformer");
class CreateShopTimingDto {
    dayOfWeek;
    openTime;
    closeTime;
    isClosed;
}
exports.CreateShopTimingDto = CreateShopTimingDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Day of week (0=Sunday, 1=Monday, ..., 6=Saturday)', minimum: 0, maximum: 6 }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    (0, class_validator_1.Max)(6),
    __metadata("design:type", Number)
], CreateShopTimingDto.prototype, "dayOfWeek", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '09:00', description: 'Opening time (HH:mm format)' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^([01]\d|2[0-3]):([0-5]\d)$/, { message: 'openTime must be in HH:mm format' }),
    __metadata("design:type", String)
], CreateShopTimingDto.prototype, "openTime", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ example: '21:00', description: 'Closing time (HH:mm format)' }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.Matches)(/^([01]\d|2[0-3]):([0-5]\d)$/, { message: 'closeTime must be in HH:mm format' }),
    __metadata("design:type", String)
], CreateShopTimingDto.prototype, "closeTime", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: false, description: 'Set true if shop is closed this entire day of the week (e.g. closed on Sundays)' }),
    (0, class_validator_1.IsBoolean)(),
    (0, class_validator_1.IsOptional)(),
    __metadata("design:type", Boolean)
], CreateShopTimingDto.prototype, "isClosed", void 0);
class BulkUpdateTimingsDto {
    timings;
}
exports.BulkUpdateTimingsDto = BulkUpdateTimingsDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [CreateShopTimingDto], description: 'Array of all 7 days timings. Partner sets opening, closing, or isClosed for each day.' }),
    (0, class_validator_1.IsArray)(),
    (0, class_validator_1.ValidateNested)({ each: true }),
    (0, class_transformer_1.Type)(() => CreateShopTimingDto),
    __metadata("design:type", Array)
], BulkUpdateTimingsDto.prototype, "timings", void 0);
class CreateShopHolidayDto {
    date;
    reason;
}
exports.CreateShopHolidayDto = CreateShopHolidayDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: '2026-10-24', description: 'The specific date the shop will be closed (ISO 8601 date string)' }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateShopHolidayDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ example: 'Diwali', description: 'Optional reason for closure shown to customers' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateShopHolidayDto.prototype, "reason", void 0);
//# sourceMappingURL=create-shop-timing.dto.js.map