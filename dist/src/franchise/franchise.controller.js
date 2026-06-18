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
exports.FranchiseController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const franchise_service_1 = require("./franchise.service");
const franchise_dto_1 = require("./dto/franchise.dto");
let FranchiseController = class FranchiseController {
    franchiseService;
    constructor(franchiseService) {
        this.franchiseService = franchiseService;
    }
    createDistrictAdmin(dto) {
        return this.franchiseService.createDistrictAdmin(dto);
    }
    getAllDistrictAdmins() {
        return this.franchiseService.getAllDistrictAdmins();
    }
    toggleDistrictAdmin(id, body) {
        return this.franchiseService.toggleDistrictAdmin(id, body.isActive);
    }
    updateDistrictPermissions(id, dto) {
        return this.franchiseService.updateDistrictAdminPermissions(id, dto);
    }
    getDistrictPerformance(id, startDate, endDate) {
        return this.franchiseService.getDistrictAdminPerformance(id, new Date(startDate), new Date(endDate));
    }
    createMarketAdmin(dto) {
        return this.franchiseService.createMarketAdmin(dto);
    }
    getAllMarketAdmins(districtAdminId) {
        return this.franchiseService.getAllMarketAdmins(districtAdminId);
    }
    updateMarketPermissions(id, dto) {
        return this.franchiseService.updateMarketAdminPermissions(id, dto);
    }
    assignTerritory(id, dto) {
        return this.franchiseService.assignTerritory(id, dto);
    }
    getTerritories(id) {
        return this.franchiseService.getMarketAdminTerritories(id);
    }
    getAssignedShops(id, page = 1, limit = 20) {
        return this.franchiseService.getAssignedShops(id, Number(page), Number(limit));
    }
    getAssignedRiders(id, page = 1, limit = 20) {
        return this.franchiseService.getAssignedRiders(id, Number(page), Number(limit));
    }
};
exports.FranchiseController = FranchiseController;
__decorate([
    (0, common_1.Post)('district-admins'),
    (0, swagger_1.ApiOperation)({ summary: 'SuperAdmin: Create a new District Admin from an existing user' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [franchise_dto_1.CreateDistrictAdminDto]),
    __metadata("design:returntype", void 0)
], FranchiseController.prototype, "createDistrictAdmin", null);
__decorate([
    (0, common_1.Get)('district-admins'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'List all District Admins with their market admin counts' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], FranchiseController.prototype, "getAllDistrictAdmins", null);
__decorate([
    (0, common_1.Patch)('district-admins/:id/toggle'),
    (0, swagger_1.ApiOperation)({ summary: 'SuperAdmin: Activate or deactivate a District Admin' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], FranchiseController.prototype, "toggleDistrictAdmin", null);
__decorate([
    (0, common_1.Patch)('district-admins/:id/permissions'),
    (0, swagger_1.ApiOperation)({ summary: 'SuperAdmin: Update granular permissions for a District Admin' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, franchise_dto_1.UpdatePermissionsDto]),
    __metadata("design:returntype", void 0)
], FranchiseController.prototype, "updateDistrictPermissions", null);
__decorate([
    (0, common_1.Get)('district-admins/:id/performance'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'Get District Admin performance report (revenue, orders, shops)' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)('startDate')),
    __param(2, (0, common_1.Query)('endDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", void 0)
], FranchiseController.prototype, "getDistrictPerformance", null);
__decorate([
    (0, common_1.Post)('market-admins'),
    (0, swagger_1.ApiOperation)({ summary: 'SuperAdmin: Create a new Market Admin from an existing user' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [franchise_dto_1.CreateMarketAdminDto]),
    __metadata("design:returntype", void 0)
], FranchiseController.prototype, "createMarketAdmin", null);
__decorate([
    (0, common_1.Get)('market-admins'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'List all Market Admins, optionally filtered by District Admin' }),
    (0, swagger_1.ApiQuery)({ name: 'districtAdminId', required: false }),
    __param(0, (0, common_1.Query)('districtAdminId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FranchiseController.prototype, "getAllMarketAdmins", null);
__decorate([
    (0, common_1.Patch)('market-admins/:id/permissions'),
    (0, swagger_1.ApiOperation)({ summary: 'SuperAdmin: Update granular permissions for a Market Admin' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, franchise_dto_1.UpdatePermissionsDto]),
    __metadata("design:returntype", void 0)
], FranchiseController.prototype, "updateMarketPermissions", null);
__decorate([
    (0, common_1.Post)('market-admins/:id/territories'),
    (0, swagger_1.ApiOperation)({ summary: 'SuperAdmin: Assign a market territory to a Market Admin' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, franchise_dto_1.AssignTerritoryDto]),
    __metadata("design:returntype", void 0)
], FranchiseController.prototype, "assignTerritory", null);
__decorate([
    (0, common_1.Get)('market-admins/:id/territories'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'List all territory assignments for a Market Admin' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], FranchiseController.prototype, "getTerritories", null);
__decorate([
    (0, common_1.Get)('market-admins/:id/shops'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'List all Shops assigned to a Market Admin based on territory' }),
    (0, swagger_1.ApiQuery)({ name: 'page', required: false }),
    (0, swagger_1.ApiQuery)({ name: 'limit', required: false }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number, Number]),
    __metadata("design:returntype", void 0)
], FranchiseController.prototype, "getAssignedShops", null);
__decorate([
    (0, common_1.Get)('market-admins/:id/riders'),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiOperation)({ summary: 'List all Riders active in a Market Admin\'s territory' }),
    (0, swagger_1.ApiQuery)({ name: 'page', required: false }),
    (0, swagger_1.ApiQuery)({ name: 'limit', required: false }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Query)('page')),
    __param(2, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Number, Number]),
    __metadata("design:returntype", void 0)
], FranchiseController.prototype, "getAssignedRiders", null);
exports.FranchiseController = FranchiseController = __decorate([
    (0, swagger_1.ApiTags)('Franchise / Market Admin Management (Module 47)'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN'),
    (0, common_1.Controller)('franchise'),
    __metadata("design:paramtypes", [franchise_service_1.FranchiseService])
], FranchiseController);
//# sourceMappingURL=franchise.controller.js.map