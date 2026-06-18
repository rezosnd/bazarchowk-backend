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
exports.FinanceController = void 0;
const common_1 = require("@nestjs/common");
const finance_service_1 = require("./finance.service");
const finance_dto_1 = require("./dto/finance.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
const swagger_1 = require("@nestjs/swagger");
let FinanceController = class FinanceController {
    financeService;
    constructor(financeService) {
        this.financeService = financeService;
    }
    getAccounts() {
        return this.financeService.getAccountBalances();
    }
    getLedger(accountId, page, limit) {
        return this.financeService.getLedgerEntries(accountId, Number(page || 1), Number(limit || 50));
    }
    recordExpense(dto, user) {
        return this.financeService.recordExpense(user.id, dto);
    }
    getExpenses(page, limit) {
        return this.financeService.getExpenses(Number(page || 1), Number(limit || 50));
    }
    recordTransaction(dto) {
        return this.financeService.recordTransaction(dto);
    }
    updateTransactionStatus(transactionId, status) {
        return this.financeService.updateTransactionStatus(transactionId, status);
    }
    getPnlReport(query) {
        return this.financeService.getProfitAndLossReport(query);
    }
};
exports.FinanceController = FinanceController;
__decorate([
    (0, common_1.Get)('accounts'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'FINANCE_ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all finance accounts and their balances' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], FinanceController.prototype, "getAccounts", null);
__decorate([
    (0, common_1.Get)('accounts/:accountId/ledger'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'FINANCE_ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Get ledger entries for a specific account' }),
    __param(0, (0, common_1.Param)('accountId')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], FinanceController.prototype, "getLedger", null);
__decorate([
    (0, common_1.Post)('expenses'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'FINANCE_ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Record a business expense' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [finance_dto_1.RecordExpenseDto, Object]),
    __metadata("design:returntype", void 0)
], FinanceController.prototype, "recordExpense", null);
__decorate([
    (0, common_1.Get)('expenses'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'FINANCE_ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Get recorded expenses' }),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], FinanceController.prototype, "getExpenses", null);
__decorate([
    (0, common_1.Post)('transactions'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'FINANCE_ADMIN', 'SYSTEM'),
    (0, swagger_1.ApiOperation)({ summary: 'Record a raw financial transaction (Bank/Razorpay)' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [finance_dto_1.RecordTransactionDto]),
    __metadata("design:returntype", void 0)
], FinanceController.prototype, "recordTransaction", null);
__decorate([
    (0, common_1.Patch)('transactions/:transactionId/status'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'FINANCE_ADMIN', 'SYSTEM'),
    (0, swagger_1.ApiOperation)({ summary: 'Update transaction status (e.g., PENDING -> SUCCESS)' }),
    __param(0, (0, common_1.Param)('transactionId')),
    __param(1, (0, common_1.Body)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], FinanceController.prototype, "updateTransactionStatus", null);
__decorate([
    (0, common_1.Get)('reports/pnl'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'FINANCE_ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Get Profit & Loss Report for a date range' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [finance_dto_1.FinanceReportQueryDto]),
    __metadata("design:returntype", void 0)
], FinanceController.prototype, "getPnlReport", null);
exports.FinanceController = FinanceController = __decorate([
    (0, swagger_1.ApiTags)('Accounting & Finance'),
    (0, common_1.Controller)('finance'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [finance_service_1.FinanceService])
], FinanceController);
//# sourceMappingURL=finance.controller.js.map