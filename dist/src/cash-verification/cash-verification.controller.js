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
exports.CashVerificationController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const cash_verification_service_1 = require("./cash-verification.service");
const cash_verification_dto_1 = require("./dto/cash-verification.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
let CashVerificationController = class CashVerificationController {
    cashVerificationService;
    constructor(cashVerificationService) {
        this.cashVerificationService = cashVerificationService;
    }
    submitCash(user, dto) {
        return this.cashVerificationService.submitCash(user.id, dto);
    }
    verifyCash(user, verificationId, dto) {
        return this.cashVerificationService.verifyCash(user.id, verificationId, dto);
    }
    getMyHistory(user, page, limit) {
        return this.cashVerificationService.getRiderHistory(user.id, Number(page || 1), Number(limit || 20));
    }
    getPendingVerifications(page, limit) {
        return this.cashVerificationService.getPendingVerifications(Number(page || 1), Number(limit || 50));
    }
    getDailyReconciliation(date) {
        if (!date) {
            date = new Date().toISOString();
        }
        return this.cashVerificationService.generateDailyReconciliationReport(date);
    }
    getShortages(page, limit, status) {
        return this.cashVerificationService.getShortages(Number(page || 1), Number(limit || 50), status);
    }
};
exports.CashVerificationController = CashVerificationController;
__decorate([
    (0, common_1.Post)('submit'),
    (0, roles_decorator_1.Roles)('DELIVERY_PARTNER'),
    (0, swagger_1.ApiOperation)({ summary: 'Rider submits physical cash at a hub' }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, cash_verification_dto_1.SubmitCashDto]),
    __metadata("design:returntype", void 0)
], CashVerificationController.prototype, "submitCash", null);
__decorate([
    (0, common_1.Post)(':id/verify'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'MARKET_ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Admin physically counts and verifies the cash submission' }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, cash_verification_dto_1.VerifyCashDto]),
    __metadata("design:returntype", void 0)
], CashVerificationController.prototype, "verifyCash", null);
__decorate([
    (0, common_1.Get)('my-history'),
    (0, roles_decorator_1.Roles)('DELIVERY_PARTNER'),
    (0, swagger_1.ApiOperation)({ summary: 'Rider views their past cash submissions and receipts' }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String]),
    __metadata("design:returntype", void 0)
], CashVerificationController.prototype, "getMyHistory", null);
__decorate([
    (0, common_1.Get)('pending'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'MARKET_ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Admin views all pending rider cash drops at their hub' }),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], CashVerificationController.prototype, "getPendingVerifications", null);
__decorate([
    (0, common_1.Get)('reconciliation'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'MARKET_ADMIN', 'FINANCE_MANAGER'),
    (0, swagger_1.ApiOperation)({ summary: 'Generate daily reconciliation report for a specific date' }),
    __param(0, (0, common_1.Query)('date')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], CashVerificationController.prototype, "getDailyReconciliation", null);
__decorate([
    (0, common_1.Get)('shortages'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'MARKET_ADMIN', 'FINANCE_MANAGER'),
    (0, swagger_1.ApiOperation)({ summary: 'View all rider cash shortages' }),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], CashVerificationController.prototype, "getShortages", null);
exports.CashVerificationController = CashVerificationController = __decorate([
    (0, swagger_1.ApiTags)('Rider Cash Verification'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Controller)('cash-verification'),
    __metadata("design:paramtypes", [cash_verification_service_1.CashVerificationService])
], CashVerificationController);
//# sourceMappingURL=cash-verification.controller.js.map