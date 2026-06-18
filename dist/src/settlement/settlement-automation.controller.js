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
exports.SettlementAutomationController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const settlement_automation_service_1 = require("./settlement-automation.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
const settlement_automation_dto_1 = require("./dto/settlement-automation.dto");
let SettlementAutomationController = class SettlementAutomationController {
    automationService;
    constructor(automationService) {
        this.automationService = automationService;
    }
    generateBatch(dto) {
        return this.automationService.generateSettlementBatch(dto.frequency, new Date(dto.periodStart), new Date(dto.periodEnd));
    }
    approveBatch(user, batchId) {
        return this.automationService.approveSettlementBatch(user.id, batchId);
    }
    getBatches(page, limit) {
        return this.automationService.getSettlementBatches(Number(page || 1), Number(limit || 20));
    }
};
exports.SettlementAutomationController = SettlementAutomationController;
__decorate([
    (0, common_1.Post)('generate-batch'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'FINANCE_MANAGER'),
    (0, swagger_1.ApiOperation)({ summary: 'Manually trigger a settlement batch generation for a specific period' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [settlement_automation_dto_1.GenerateSettlementBatchDto]),
    __metadata("design:returntype", void 0)
], SettlementAutomationController.prototype, "generateBatch", null);
__decorate([
    (0, common_1.Post)('batches/:id/approve'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'FINANCE_MANAGER'),
    (0, swagger_1.ApiOperation)({ summary: 'Approve a generated settlement batch to initiate payouts' }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], SettlementAutomationController.prototype, "approveBatch", null);
__decorate([
    (0, common_1.Get)('batches'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'FINANCE_MANAGER'),
    (0, swagger_1.ApiOperation)({ summary: 'List all settlement batches' }),
    (0, swagger_1.ApiQuery)({ name: 'page', required: false, type: Number }),
    (0, swagger_1.ApiQuery)({ name: 'limit', required: false, type: Number }),
    __param(0, (0, common_1.Query)('page')),
    __param(1, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], SettlementAutomationController.prototype, "getBatches", null);
exports.SettlementAutomationController = SettlementAutomationController = __decorate([
    (0, swagger_1.ApiTags)('Settlement Automation'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, common_1.Controller)('settlement-automation'),
    __metadata("design:paramtypes", [settlement_automation_service_1.SettlementAutomationService])
], SettlementAutomationController);
//# sourceMappingURL=settlement-automation.controller.js.map