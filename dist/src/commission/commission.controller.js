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
exports.CommissionController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const commission_service_1 = require("./commission.service");
const commission_dto_1 = require("./dto/commission.dto");
let CommissionController = class CommissionController {
    commissionService;
    constructor(commissionService) {
        this.commissionService = commissionService;
    }
    createRule(dto) {
        return this.commissionService.createRule(dto);
    }
    getAllRules() {
        return this.commissionService.getAllRules();
    }
    updateRule(id, dto) {
        return this.commissionService.updateRule(id, dto);
    }
    toggleRule(id, body) {
        return this.commissionService.toggleRule(id, body.isActive);
    }
    calculateCommission(dto) {
        return this.commissionService.calculateAndRecord(dto);
    }
    getShopCommissions(shopId, page = 1, limit = 20) {
        return this.commissionService.getShopCommissionHistory(shopId, Number(page), Number(limit));
    }
    getRevenueSummary(startDate, endDate, citySlug) {
        return this.commissionService.getRevenueSummary(new Date(startDate), new Date(endDate), citySlug);
    }
    getCityBreakdown(startDate, endDate) {
        return this.commissionService.getCityRevenueBreakdown(new Date(startDate), new Date(endDate));
    }
    getLedger(page = 1, limit = 50, entryType, citySlug) {
        return this.commissionService.getLedger(Number(page), Number(limit), entryType, citySlug);
    }
};
exports.CommissionController = CommissionController;
__decorate([
    (0, common_1.Post)('rules'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Create a commission rule (GLOBAL, CITY, CATEGORY, or SHOP scope)' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [commission_dto_1.CreateCommissionRuleDto]),
    __metadata("design:returntype", void 0)
], CommissionController.prototype, "createRule", null);
__decorate([
    (0, common_1.Get)('rules'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'List all active commission rules' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], CommissionController.prototype, "getAllRules", null);
__decorate([
    (0, common_1.Patch)('rules/:id'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Update a commission rule' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], CommissionController.prototype, "updateRule", null);
__decorate([
    (0, common_1.Patch)('rules/:id/toggle'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Activate or deactivate a commission rule' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], CommissionController.prototype, "toggleRule", null);
__decorate([
    (0, common_1.Post)('calculate'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Calculate and record commission for a delivered order' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [commission_dto_1.CalculateCommissionDto]),
    __metadata("design:returntype", void 0)
], CommissionController.prototype, "calculateCommission", null);
__decorate([
    (0, common_1.Get)('shops/:shopId/history'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN', 'SHOP_OWNER'),
    (0, swagger_1.ApiOperation)({ summary: 'Get commission history for a specific shop' }),
    __param(0, (0, common_1.Param)('shopId')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number, Number]),
    __metadata("design:returntype", void 0)
], CommissionController.prototype, "getShopCommissions", null);
__decorate([
    (0, common_1.Get)('reports/summary'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Platform revenue summary: total, by type, unsettled breakdown' }),
    (0, swagger_1.ApiQuery)({ name: 'startDate', required: true }),
    (0, swagger_1.ApiQuery)({ name: 'endDate', required: true }),
    (0, swagger_1.ApiQuery)({ name: 'citySlug', required: false }),
    __param(0, (0, common_1.Query)('startDate')),
    __param(1, (0, common_1.Query)('endDate')),
    __param(2, (0, common_1.Query)('citySlug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], CommissionController.prototype, "getRevenueSummary", null);
__decorate([
    (0, common_1.Get)('reports/city-breakdown'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Revenue breakdown grouped by city and entry type' }),
    __param(0, (0, common_1.Query)('startDate')),
    __param(1, (0, common_1.Query)('endDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], CommissionController.prototype, "getCityBreakdown", null);
__decorate([
    (0, common_1.Get)('ledger'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Paginated full revenue ledger with filters' }),
    (0, swagger_1.ApiQuery)({ name: 'entryType', required: false }),
    (0, swagger_1.ApiQuery)({ name: 'citySlug', required: false }),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('entryType')),
    __param(3, (0, common_1.Query)('citySlug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Number, String, String]),
    __metadata("design:returntype", void 0)
], CommissionController.prototype, "getLedger", null);
exports.CommissionController = CommissionController = __decorate([
    (0, swagger_1.ApiTags)('Commission & Revenue Engine (Module 48)'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Controller)('commission'),
    __metadata("design:paramtypes", [commission_service_1.CommissionService])
], CommissionController);
//# sourceMappingURL=commission.controller.js.map