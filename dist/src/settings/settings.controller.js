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
exports.SettingsController = void 0;
const common_1 = require("@nestjs/common");
const settings_service_1 = require("./settings.service");
const setting_dto_1 = require("./dto/setting.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const swagger_1 = require("@nestjs/swagger");
let SettingsController = class SettingsController {
    settingsService;
    constructor(settingsService) {
        this.settingsService = settingsService;
    }
    async getStartupConfig(platform, version) {
        const maintenance = await this.settingsService.getSetting('MAINTENANCE_MODE');
        const flags = await this.settingsService.getActiveFeatureFlags();
        let versionCheck = null;
        if (platform && version) {
            try {
                versionCheck = await this.settingsService.checkAppVersion(platform, version);
            }
            catch (e) {
            }
        }
        return {
            maintenanceMode: maintenance?.value === 'true',
            featureFlags: flags.map(f => f.name),
            versionCheck
        };
    }
    upsertSetting(req, dto) {
        return this.settingsService.upsertSetting(dto, req.user.userId);
    }
    toggleFeatureFlag(dto) {
        return this.settingsService.toggleFeatureFlag(dto);
    }
    createBanner(dto) {
        return this.settingsService.createBanner(dto);
    }
    getActiveBanners(position) {
        return this.settingsService.getActiveBanners(position);
    }
    updateAppVersion(dto) {
        return this.settingsService.updateAppVersion(dto);
    }
};
exports.SettingsController = SettingsController;
__decorate([
    (0, common_1.Get)('init'),
    (0, swagger_1.ApiOperation)({ summary: 'Get global startup config (Flags, Version, Maintenance)' }),
    __param(0, (0, common_1.Query)('platform')),
    __param(1, (0, common_1.Query)('version')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", Promise)
], SettingsController.prototype, "getStartupConfig", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Post)('config'),
    (0, swagger_1.ApiOperation)({ summary: 'Upsert global app setting' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, setting_dto_1.UpdateSettingDto]),
    __metadata("design:returntype", void 0)
], SettingsController.prototype, "upsertSetting", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Post)('flags'),
    (0, swagger_1.ApiOperation)({ summary: 'Toggle feature flag' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [setting_dto_1.ToggleFeatureFlagDto]),
    __metadata("design:returntype", void 0)
], SettingsController.prototype, "toggleFeatureFlag", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN', 'ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Post)('banners'),
    (0, swagger_1.ApiOperation)({ summary: 'Create new active banner' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [setting_dto_1.CreateBannerDto]),
    __metadata("design:returntype", void 0)
], SettingsController.prototype, "createBanner", null);
__decorate([
    (0, common_1.Get)('banners'),
    (0, swagger_1.ApiOperation)({ summary: 'Get active banners' }),
    __param(0, (0, common_1.Query)('position')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SettingsController.prototype, "getActiveBanners", null);
__decorate([
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SUPER_ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Post)('version'),
    (0, swagger_1.ApiOperation)({ summary: 'Update App Version Control' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [setting_dto_1.UpdateAppVersionDto]),
    __metadata("design:returntype", void 0)
], SettingsController.prototype, "updateAppVersion", null);
exports.SettingsController = SettingsController = __decorate([
    (0, swagger_1.ApiTags)('Settings & Configuration'),
    (0, common_1.Controller)('settings'),
    __metadata("design:paramtypes", [settings_service_1.SettingsService])
], SettingsController);
//# sourceMappingURL=settings.controller.js.map