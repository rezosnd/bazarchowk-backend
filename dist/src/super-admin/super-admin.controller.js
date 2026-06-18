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
exports.SuperAdminController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const super_admin_service_1 = require("./super-admin.service");
const super_admin_dto_1 = require("./dto/super-admin.dto");
let SuperAdminController = class SuperAdminController {
    superAdminService;
    constructor(superAdminService) {
        this.superAdminService = superAdminService;
    }
    getDashboard() {
        return this.superAdminService.getPlatformOverview();
    }
    getUsers(query) {
        return this.superAdminService.getAllUsers(Number(query.page || 1), Number(query.limit || 50), query.search);
    }
    banUser(id) {
        return this.superAdminService.banUser(id);
    }
    unbanUser(id) {
        return this.superAdminService.unbanUser(id);
    }
    getShops(query) {
        return this.superAdminService.getAllShops(Number(query.page || 1), Number(query.limit || 50), query.verified);
    }
    verifyShop(id) {
        return this.superAdminService.verifyShop(id);
    }
    suspendShop(id) {
        return this.superAdminService.suspendShop(id);
    }
    getRevenue(query) {
        return this.superAdminService.getRevenueReport(new Date(query.startDate), new Date(query.endDate), query.groupBy);
    }
    getPendingAds() {
        return this.superAdminService.getPendingAds();
    }
    approveAd(id) {
        return this.superAdminService.approveAd(id);
    }
    rejectAd(id) {
        return this.superAdminService.rejectAd(id);
    }
    getDeliveryNetwork(query) {
        return this.superAdminService.getDeliveryNetwork(Number(query.page || 1), Number(query.limit || 50));
    }
    getFraudLogs(query) {
        return this.superAdminService.getFraudLogs(Number(query.page || 1), Number(query.limit || 50), query.resolved);
    }
    resolveFraudLog(id) {
        return this.superAdminService.resolveFraudLog(id);
    }
    createMarket(dto) {
        return this.superAdminService.createMarket(dto);
    }
    getMarkets(query) {
        return this.superAdminService.getMarkets(Number(query.page || 1), Number(query.limit || 50), query.search);
    }
    updateMarket(id, dto) {
        return this.superAdminService.updateMarket(id, dto);
    }
    createCity(dto) {
        return this.superAdminService.createCityConfig(dto);
    }
    getCities(query) {
        return this.superAdminService.getCities(Number(query.page || 1), Number(query.limit || 50));
    }
    getAdminActions(query) {
        return this.superAdminService.getAdminActions(Number(query.page || 1), Number(query.limit || 50));
    }
    getReports(query, reportType) {
        return this.superAdminService.getPlatformReports(Number(query.page || 1), Number(query.limit || 50), reportType);
    }
    getOperationalLogs(query, severity, moduleName) {
        return this.superAdminService.getOperationalLogs(Number(query.page || 1), Number(query.limit || 50), severity, moduleName);
    }
    resolveOperationalLog(id) {
        return this.superAdminService.resolveOperationalLog(id);
    }
    getCashCollections(query, status) {
        return this.superAdminService.getCashCollections(Number(query.page || 1), Number(query.limit || 50), status);
    }
};
exports.SuperAdminController = SuperAdminController;
__decorate([
    (0, common_1.Get)('dashboard'),
    (0, swagger_1.ApiOperation)({ summary: 'Platform-wide overview: users, revenue, shops, fraud, support' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "getDashboard", null);
__decorate([
    (0, common_1.Get)('users'),
    (0, swagger_1.ApiOperation)({ summary: 'List all users with search & pagination' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [super_admin_dto_1.PaginationQueryDto]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "getUsers", null);
__decorate([
    (0, common_1.Patch)('users/:id/ban'),
    (0, swagger_1.ApiOperation)({ summary: 'Ban a user account' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "banUser", null);
__decorate([
    (0, common_1.Patch)('users/:id/unban'),
    (0, swagger_1.ApiOperation)({ summary: 'Unban a user account' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "unbanUser", null);
__decorate([
    (0, common_1.Get)('shops'),
    (0, swagger_1.ApiOperation)({ summary: 'List all shops with verification filter & pagination' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [super_admin_dto_1.ShopFilterDto]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "getShops", null);
__decorate([
    (0, common_1.Patch)('shops/:id/verify'),
    (0, swagger_1.ApiOperation)({ summary: 'Verify a shop (allow it to go live)' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "verifyShop", null);
__decorate([
    (0, common_1.Patch)('shops/:id/suspend'),
    (0, swagger_1.ApiOperation)({ summary: 'Suspend/deactivate a shop' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "suspendShop", null);
__decorate([
    (0, common_1.Get)('revenue'),
    (0, swagger_1.ApiOperation)({ summary: 'Platform revenue report with top shops' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [super_admin_dto_1.RevenueFilterDto]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "getRevenue", null);
__decorate([
    (0, common_1.Get)('ads/pending'),
    (0, swagger_1.ApiOperation)({ summary: 'List all pending advertisement approvals' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "getPendingAds", null);
__decorate([
    (0, common_1.Patch)('ads/:id/approve'),
    (0, swagger_1.ApiOperation)({ summary: 'Approve an advertisement (sets status to ACTIVE)' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "approveAd", null);
__decorate([
    (0, common_1.Patch)('ads/:id/reject'),
    (0, swagger_1.ApiOperation)({ summary: 'Reject an advertisement' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "rejectAd", null);
__decorate([
    (0, common_1.Get)('delivery-partners'),
    (0, swagger_1.ApiOperation)({ summary: 'List all registered delivery partners with stats' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [super_admin_dto_1.PaginationQueryDto]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "getDeliveryNetwork", null);
__decorate([
    (0, common_1.Get)('fraud-logs'),
    (0, swagger_1.ApiOperation)({ summary: 'List all fraud logs (filter by resolved status)' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [super_admin_dto_1.FraudFilterDto]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "getFraudLogs", null);
__decorate([
    (0, common_1.Patch)('fraud-logs/:id/resolve'),
    (0, swagger_1.ApiOperation)({ summary: 'Mark a fraud log as resolved' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "resolveFraudLog", null);
__decorate([
    (0, common_1.Post)('markets'),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new Market zone within a Village' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [super_admin_dto_1.CreateMarketDto]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "createMarket", null);
__decorate([
    (0, common_1.Get)('markets'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all markets' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [super_admin_dto_1.PaginationQueryDto]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "getMarkets", null);
__decorate([
    (0, common_1.Patch)('markets/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Update a market zone' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, super_admin_dto_1.UpdateMarketDto]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "updateMarket", null);
__decorate([
    (0, common_1.Post)('cities'),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new City configuration for regional operations' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [super_admin_dto_1.CreateCityConfigDto]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "createCity", null);
__decorate([
    (0, common_1.Get)('cities'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all city configurations' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [super_admin_dto_1.PaginationQueryDto]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "getCities", null);
__decorate([
    (0, common_1.Get)('actions'),
    (0, swagger_1.ApiOperation)({ summary: 'Get audit log of all super admin actions' }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [super_admin_dto_1.PaginationQueryDto]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "getAdminActions", null);
__decorate([
    (0, common_1.Get)('reports'),
    (0, swagger_1.ApiOperation)({ summary: 'Get generated platform reports' }),
    (0, swagger_1.ApiQuery)({ name: 'reportType', required: false }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Query)('reportType')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [super_admin_dto_1.PaginationQueryDto, String]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "getReports", null);
__decorate([
    (0, common_1.Get)('logs/operational'),
    (0, swagger_1.ApiOperation)({ summary: 'Get system operational logs' }),
    (0, swagger_1.ApiQuery)({ name: 'severity', required: false }),
    (0, swagger_1.ApiQuery)({ name: 'module', required: false }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Query)('severity')),
    __param(2, (0, common_1.Query)('module')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [super_admin_dto_1.PaginationQueryDto, String, String]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "getOperationalLogs", null);
__decorate([
    (0, common_1.Patch)('logs/operational/:id/resolve'),
    (0, swagger_1.ApiOperation)({ summary: 'Mark an operational log as resolved' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "resolveOperationalLog", null);
__decorate([
    (0, common_1.Get)('cash-collections'),
    (0, swagger_1.ApiOperation)({ summary: 'Monitor rider cash collections' }),
    (0, swagger_1.ApiQuery)({ name: 'status', required: false }),
    __param(0, (0, common_1.Query)()),
    __param(1, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [super_admin_dto_1.PaginationQueryDto, String]),
    __metadata("design:returntype", void 0)
], SuperAdminController.prototype, "getCashCollections", null);
exports.SuperAdminController = SuperAdminController = __decorate([
    (0, swagger_1.ApiTags)('Super Admin Platform (Ecosystem Management)'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN'),
    (0, common_1.Controller)('super-admin'),
    __metadata("design:paramtypes", [super_admin_service_1.SuperAdminService])
], SuperAdminController);
//# sourceMappingURL=super-admin.controller.js.map