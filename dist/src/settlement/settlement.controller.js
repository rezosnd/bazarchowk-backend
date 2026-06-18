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
exports.SettlementController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
const settlement_service_1 = require("./settlement.service");
const settlement_dto_1 = require("./dto/settlement.dto");
let SettlementController = class SettlementController {
    settlementService;
    constructor(settlementService) {
        this.settlementService = settlementService;
    }
    recordCashCollection(dto, user) {
        return this.settlementService.recordCashCollection(user.id, dto);
    }
    getRiderCashSummary(user) {
        return this.settlementService.getRiderCashSummary(user.id);
    }
    submitDeposit(dto, user) {
        return this.settlementService.submitRiderDeposit(user.id, dto);
    }
    getPendingDeposits() {
        return this.settlementService.getPendingDeposits();
    }
    verifyDeposit(id, dto, user) {
        return this.settlementService.verifyDeposit(id, user.id, dto);
    }
    createSettlement(dto, user) {
        return this.settlementService.createShopSettlement(user.id, dto);
    }
    getSettlements(shopId, status, page = 1, limit = 20) {
        return this.settlementService.getSettlements(shopId, status, Number(page), Number(limit));
    }
    markPaid(id, dto) {
        return this.settlementService.markSettlementPaid(id, dto);
    }
    getReport(startDate, endDate) {
        return this.settlementService.getSettlementReport(new Date(startDate), new Date(endDate));
    }
};
exports.SettlementController = SettlementController;
__decorate([
    (0, common_1.Post)('cash/record'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('DELIVERY_PARTNER'),
    (0, swagger_1.ApiOperation)({ summary: 'Rider: Record cash collected for a COD order after delivery' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [settlement_dto_1.RecordCashCollectionDto, Object]),
    __metadata("design:returntype", void 0)
], SettlementController.prototype, "recordCashCollection", null);
__decorate([
    (0, common_1.Get)('cash/my-summary'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('DELIVERY_PARTNER'),
    (0, swagger_1.ApiOperation)({ summary: 'Rider: Get outstanding cash collections and total due' }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SettlementController.prototype, "getRiderCashSummary", null);
__decorate([
    (0, common_1.Post)('deposits/submit'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('DELIVERY_PARTNER'),
    (0, swagger_1.ApiOperation)({ summary: 'Rider: Submit a batch of collected cash to market admin' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [settlement_dto_1.SubmitRiderDepositDto, Object]),
    __metadata("design:returntype", void 0)
], SettlementController.prototype, "submitDeposit", null);
__decorate([
    (0, common_1.Get)('deposits/pending'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Admin: Get all pending rider cash deposits awaiting verification' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SettlementController.prototype, "getPendingDeposits", null);
__decorate([
    (0, common_1.Patch)('deposits/:id/verify'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Admin: Verify or reject a rider cash deposit' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, settlement_dto_1.VerifyDepositDto, Object]),
    __metadata("design:returntype", void 0)
], SettlementController.prototype, "verifyDeposit", null);
__decorate([
    (0, common_1.Post)('shops/create'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Admin: Generate a settlement for a shop for a given date range' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [settlement_dto_1.CreateSettlementDto, Object]),
    __metadata("design:returntype", void 0)
], SettlementController.prototype, "createSettlement", null);
__decorate([
    (0, common_1.Get)('shops/list'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Admin: List all shop settlements with filters' }),
    (0, swagger_1.ApiQuery)({ name: 'shopId', required: false }),
    (0, swagger_1.ApiQuery)({ name: 'status', required: false }),
    __param(0, (0, common_1.Query)('shopId')),
    __param(1, (0, common_1.Query)('status')),
    __param(2, (0, common_1.Query)('page')),
    __param(3, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Number, Number]),
    __metadata("design:returntype", void 0)
], SettlementController.prototype, "getSettlements", null);
__decorate([
    (0, common_1.Patch)('shops/:id/mark-paid'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'SuperAdmin: Mark a settlement as COMPLETED with payment reference' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, settlement_dto_1.MarkSettlementPaidDto]),
    __metadata("design:returntype", void 0)
], SettlementController.prototype, "markPaid", null);
__decorate([
    (0, common_1.Get)('reports/summary'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Admin: Platform-wide settlement report with commission earnings' }),
    __param(0, (0, common_1.Query)('startDate')),
    __param(1, (0, common_1.Query)('endDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], SettlementController.prototype, "getReport", null);
exports.SettlementController = SettlementController = __decorate([
    (0, swagger_1.ApiTags)('Cash Collection & Settlement (Module 46)'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, common_1.Controller)('settlement'),
    __metadata("design:paramtypes", [settlement_service_1.SettlementService])
], SettlementController);
//# sourceMappingURL=settlement.controller.js.map