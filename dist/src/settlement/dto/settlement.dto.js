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
exports.MarkSettlementPaidDto = exports.CreateSettlementDto = exports.VerifyDepositDto = exports.SubmitRiderDepositDto = exports.RecordCashCollectionDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class RecordCashCollectionDto {
    orderId;
    amountCollected;
    notes;
}
exports.RecordCashCollectionDto = RecordCashCollectionDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'The COD order ID for which cash was collected' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RecordCashCollectionDto.prototype, "orderId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Exact cash amount collected from customer' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], RecordCashCollectionDto.prototype, "amountCollected", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RecordCashCollectionDto.prototype, "notes", void 0);
class SubmitRiderDepositDto {
    collectionIds;
    totalAmount;
    receiptImageUrl;
}
exports.SubmitRiderDepositDto = SubmitRiderDepositDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Array of CashCollection IDs to include in this deposit' }),
    __metadata("design:type", Array)
], SubmitRiderDepositDto.prototype, "collectionIds", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Total cash amount being submitted' }),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0),
    __metadata("design:type", Number)
], SubmitRiderDepositDto.prototype, "totalAmount", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'URL of receipt/handover photo uploaded to R2' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], SubmitRiderDepositDto.prototype, "receiptImageUrl", void 0);
class VerifyDepositDto {
    status;
    rejectionReason;
}
exports.VerifyDepositDto = VerifyDepositDto;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['VERIFIED', 'REJECTED'] }),
    (0, class_validator_1.IsEnum)(['VERIFIED', 'REJECTED']),
    __metadata("design:type", String)
], VerifyDepositDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'Required if status is REJECTED' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], VerifyDepositDto.prototype, "rejectionReason", void 0);
class CreateSettlementDto {
    shopId;
    periodStart;
    periodEnd;
    commissionPercent;
}
exports.CreateSettlementDto = CreateSettlementDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Shop ID to settle' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateSettlementDto.prototype, "shopId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Period start date (ISO string)' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateSettlementDto.prototype, "periodStart", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Period end date (ISO string)' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateSettlementDto.prototype, "periodEnd", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ default: 5, description: 'Platform commission percentage' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsNumber)(),
    __metadata("design:type", Number)
], CreateSettlementDto.prototype, "commissionPercent", void 0);
class MarkSettlementPaidDto {
    paymentReference;
}
exports.MarkSettlementPaidDto = MarkSettlementPaidDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'Bank transfer reference or UPI transaction ID' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], MarkSettlementPaidDto.prototype, "paymentReference", void 0);
//# sourceMappingURL=settlement.dto.js.map