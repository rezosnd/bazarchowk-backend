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
exports.SettingsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let SettingsService = class SettingsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async upsertSetting(dto, adminId) {
        return this.prisma.appSetting.upsert({
            where: { key: dto.key },
            update: { value: dto.value, description: dto.description, updatedBy: adminId },
            create: { key: dto.key, value: dto.value, description: dto.description, updatedBy: adminId }
        });
    }
    async getSetting(key) {
        const setting = await this.prisma.appSetting.findUnique({ where: { key } });
        if (!setting)
            return { key, value: null };
        return setting;
    }
    async getAllSettings() {
        return this.prisma.appSetting.findMany();
    }
    async toggleFeatureFlag(dto) {
        return this.prisma.featureFlag.upsert({
            where: { name: dto.name },
            update: { isEnabled: dto.isEnabled, description: dto.description },
            create: { name: dto.name, isEnabled: dto.isEnabled, description: dto.description }
        });
    }
    async getActiveFeatureFlags() {
        return this.prisma.featureFlag.findMany({ where: { isEnabled: true } });
    }
    async createBanner(dto) {
        return this.prisma.appBanner.create({
            data: {
                ...dto,
                startDate: dto.startDate ? new Date(dto.startDate) : null,
                endDate: dto.endDate ? new Date(dto.endDate) : null,
            }
        });
    }
    async getActiveBanners(position) {
        const whereClause = { isActive: true };
        if (position)
            whereClause.position = position;
        const now = new Date();
        return this.prisma.appBanner.findMany({
            where: {
                ...whereClause,
                OR: [
                    { startDate: null, endDate: null },
                    { startDate: { lte: now }, endDate: { gte: now } }
                ]
            },
            orderBy: { createdAt: 'desc' }
        });
    }
    async updateAppVersion(dto) {
        return this.prisma.appVersion.upsert({
            where: { platform: dto.platform },
            update: {
                latestVersion: dto.latestVersion,
                minVersion: dto.minVersion,
                forceUpdate: dto.forceUpdate,
                updateUrl: dto.updateUrl,
                releaseNotes: dto.releaseNotes
            },
            create: dto
        });
    }
    async checkAppVersion(platform, currentVersion) {
        const versionConfig = await this.prisma.appVersion.findUnique({ where: { platform: platform.toUpperCase() } });
        if (!versionConfig)
            throw new common_1.NotFoundException('Version config not found for platform');
        const isUpdateAvailable = versionConfig.latestVersion !== currentVersion;
        const isForceUpdate = versionConfig.forceUpdate && currentVersion < versionConfig.minVersion;
        return {
            isUpdateAvailable,
            isForceUpdate,
            latestVersion: versionConfig.latestVersion,
            updateUrl: versionConfig.updateUrl,
            releaseNotes: versionConfig.releaseNotes
        };
    }
};
exports.SettingsService = SettingsService;
exports.SettingsService = SettingsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SettingsService);
//# sourceMappingURL=settings.service.js.map