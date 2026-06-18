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
exports.GenerateSettlementBatchDto = exports.SettlementFrequency = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
var SettlementFrequency;
(function (SettlementFrequency) {
    SettlementFrequency["DAILY"] = "DAILY";
    SettlementFrequency["WEEKLY"] = "WEEKLY";
    SettlementFrequency["MONTHLY"] = "MONTHLY";
})(SettlementFrequency || (exports.SettlementFrequency = SettlementFrequency = {}));
class GenerateSettlementBatchDto {
    frequency;
    periodStart;
    periodEnd;
}
exports.GenerateSettlementBatchDto = GenerateSettlementBatchDto;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: SettlementFrequency, description: 'Frequency type of the settlement batch' }),
    (0, class_validator_1.IsEnum)(SettlementFrequency),
    __metadata("design:type", String)
], GenerateSettlementBatchDto.prototype, "frequency", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Start date of the settlement period (ISO 8601 string)' }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], GenerateSettlementBatchDto.prototype, "periodStart", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'End date of the settlement period (ISO 8601 string)' }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], GenerateSettlementBatchDto.prototype, "periodEnd", void 0);
//# sourceMappingURL=settlement-automation.dto.js.map