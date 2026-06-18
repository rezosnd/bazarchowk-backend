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
exports.FinanceReportQueryDto = exports.RecordTransactionDto = exports.RecordExpenseDto = void 0;
const class_validator_1 = require("class-validator");
const swagger_1 = require("@nestjs/swagger");
class RecordExpenseDto {
    category;
    amount;
    date;
    description;
    receiptUrl;
}
exports.RecordExpenseDto = RecordExpenseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['MARKETING', 'SALARY', 'SERVER', 'LEGAL', 'MISC'] }),
    (0, class_validator_1.IsEnum)(['MARKETING', 'SALARY', 'SERVER', 'LEGAL', 'MISC']),
    __metadata("design:type", String)
], RecordExpenseDto.prototype, "category", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0.01),
    __metadata("design:type", Number)
], RecordExpenseDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO date string' }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], RecordExpenseDto.prototype, "date", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RecordExpenseDto.prototype, "description", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RecordExpenseDto.prototype, "receiptUrl", void 0);
class RecordTransactionDto {
    transactionId;
    type;
    method;
    amount;
    status;
    referenceId;
    referenceType;
}
exports.RecordTransactionDto = RecordTransactionDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RecordTransactionDto.prototype, "transactionId", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['CREDIT', 'DEBIT'] }),
    (0, class_validator_1.IsEnum)(['CREDIT', 'DEBIT']),
    __metadata("design:type", String)
], RecordTransactionDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['UPI', 'BANK_TRANSFER', 'CASH'] }),
    (0, class_validator_1.IsEnum)(['UPI', 'BANK_TRANSFER', 'CASH']),
    __metadata("design:type", String)
], RecordTransactionDto.prototype, "method", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsNumber)(),
    (0, class_validator_1.Min)(0.01),
    __metadata("design:type", Number)
], RecordTransactionDto.prototype, "amount", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: ['PENDING', 'SUCCESS', 'FAILED'] }),
    (0, class_validator_1.IsEnum)(['PENDING', 'SUCCESS', 'FAILED']),
    __metadata("design:type", String)
], RecordTransactionDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RecordTransactionDto.prototype, "referenceId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], RecordTransactionDto.prototype, "referenceType", void 0);
class FinanceReportQueryDto {
    startDate;
    endDate;
}
exports.FinanceReportQueryDto = FinanceReportQueryDto;
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO date string' }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], FinanceReportQueryDto.prototype, "startDate", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ description: 'ISO date string' }),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], FinanceReportQueryDto.prototype, "endDate", void 0);
//# sourceMappingURL=finance.dto.js.map