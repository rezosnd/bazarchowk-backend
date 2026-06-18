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
exports.UpdateStockDto = exports.InventoryLogType = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
var InventoryLogType;
(function (InventoryLogType) {
    InventoryLogType["RESTOCK"] = "RESTOCK";
    InventoryLogType["SALE"] = "SALE";
    InventoryLogType["RETURN"] = "RETURN";
    InventoryLogType["ADJUSTMENT"] = "ADJUSTMENT";
    InventoryLogType["DAMAGED"] = "DAMAGED";
})(InventoryLogType || (exports.InventoryLogType = InventoryLogType = {}));
class UpdateStockDto {
    delta;
    type;
    reason;
    referenceId;
}
exports.UpdateStockDto = UpdateStockDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Amount to change (positive for restock, negative for sale/damaged)' }),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], UpdateStockDto.prototype, "delta", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: InventoryLogType, description: 'Type of inventory change' }),
    (0, class_validator_1.IsEnum)(InventoryLogType),
    __metadata("design:type", String)
], UpdateStockDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Optional reason for the adjustment' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateStockDto.prototype, "reason", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Optional reference ID (like Order ID)' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], UpdateStockDto.prototype, "referenceId", void 0);
//# sourceMappingURL=update-stock.dto.js.map