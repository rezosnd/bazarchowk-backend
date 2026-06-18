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
exports.ActivityService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let ActivityService = class ActivityService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async recordLogin(userId, dto) {
        return this.prisma.loginHistory.create({
            data: {
                userId,
                ipAddress: dto.ipAddress,
                userAgent: dto.userAgent,
                deviceOs: dto.deviceOs
            }
        });
    }
    async recordSearch(userId, dto) {
        return this.prisma.searchHistory.create({
            data: {
                userId,
                query: dto.query,
                filters: dto.filters,
                results: dto.results || 0
            }
        });
    }
    async recordUserActivity(userId, dto) {
        return this.prisma.userActivity.create({
            data: {
                userId,
                actionType: dto.actionType,
                entityId: dto.entityId,
                metadata: dto.metadata
            }
        });
    }
    async getLoginHistory(userId, limit = 20) {
        return this.prisma.loginHistory.findMany({
            where: { userId },
            orderBy: { loginTime: 'desc' },
            take: Number(limit)
        });
    }
    async getUserActivity(userId, limit = 50) {
        return this.prisma.userActivity.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            take: Number(limit)
        });
    }
    async getTopSearches(limit = 10) {
        const grouped = await this.prisma.searchHistory.groupBy({
            by: ['query'],
            _count: { query: true },
            orderBy: { _count: { query: 'desc' } },
            take: Number(limit)
        });
        return grouped.map(g => ({
            query: g.query,
            count: g._count.query
        }));
    }
};
exports.ActivityService = ActivityService;
exports.ActivityService = ActivityService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ActivityService);
//# sourceMappingURL=activity.service.js.map