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
var FranchiseService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.FranchiseService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
let FranchiseService = FranchiseService_1 = class FranchiseService {
    prisma;
    notificationsService;
    logger = new common_1.Logger(FranchiseService_1.name);
    constructor(prisma, notificationsService) {
        this.prisma = prisma;
        this.notificationsService = notificationsService;
    }
    async createDistrictAdmin(dto) {
        const user = await this.prisma.user.findUnique({ where: { id: dto.userId } });
        if (!user)
            throw new common_1.NotFoundException('User not found');
        const existing = await this.prisma.districtAdmin.findUnique({ where: { userId: dto.userId } });
        if (existing)
            throw new common_1.BadRequestException('User is already a District Admin');
        const districtAdmin = await this.prisma.districtAdmin.create({
            data: {
                userId: dto.userId,
                districtName: dto.districtName,
                state: dto.state,
                permissions: {
                    create: {
                        canVerifyShops: true,
                        canManageRiders: true,
                        canViewRevenue: true,
                        canSettlePayments: true,
                        canManageAds: true,
                        canBanUsers: false,
                        canViewFraudLogs: true,
                    },
                },
            },
            include: { user: { select: { firstName: true, email: true, phone: true } }, permissions: true },
        });
        this.logger.log(`District Admin created: ${dto.districtName} → User ${dto.userId}`);
        await this.notificationsService.sendInAppNotification(dto.userId, 'Promotion: District Admin', `Congratulations! You have been appointed as the District Admin for ${dto.districtName}.`, 'SYSTEM');
        return districtAdmin;
    }
    async getAllDistrictAdmins() {
        return this.prisma.districtAdmin.findMany({
            include: {
                user: { select: { firstName: true, lastName: true, email: true, phone: true, avatarUrl: true } },
                permissions: true,
                _count: { select: { marketAdmins: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async toggleDistrictAdmin(id, isActive) {
        return this.prisma.districtAdmin.update({ where: { id }, data: { isActive } });
    }
    async createMarketAdmin(dto) {
        const user = await this.prisma.user.findUnique({ where: { id: dto.userId } });
        if (!user)
            throw new common_1.NotFoundException('User not found');
        const existing = await this.prisma.marketAdmin.findUnique({ where: { userId: dto.userId } });
        if (existing)
            throw new common_1.BadRequestException('User is already a Market Admin');
        const marketAdmin = await this.prisma.marketAdmin.create({
            data: {
                userId: dto.userId,
                marketName: dto.marketName,
                coverageArea: dto.coverageArea,
                districtAdminId: dto.districtAdminId,
                permissions: {
                    create: {
                        canVerifyShops: true,
                        canManageRiders: true,
                        canViewRevenue: true,
                        canSettlePayments: false,
                        canManageAds: false,
                        canBanUsers: false,
                        canViewFraudLogs: false,
                    },
                },
            },
            include: { user: { select: { firstName: true, email: true, phone: true } }, permissions: true },
        });
        this.logger.log(`Market Admin created: ${dto.marketName} → User ${dto.userId}`);
        await this.notificationsService.sendInAppNotification(dto.userId, 'Promotion: Market Admin', `You have been appointed as the Market Admin for ${dto.marketName}.`, 'SYSTEM');
        return marketAdmin;
    }
    async getAllMarketAdmins(districtAdminId) {
        const where = {};
        if (districtAdminId)
            where.districtAdminId = districtAdminId;
        return this.prisma.marketAdmin.findMany({
            where,
            include: {
                user: { select: { firstName: true, lastName: true, email: true, phone: true } },
                districtAdmin: { select: { districtName: true, state: true } },
                permissions: true,
                _count: { select: { assignedMarkets: true } },
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async assignTerritory(marketAdminId, dto) {
        const marketAdmin = await this.prisma.marketAdmin.findUnique({ where: { id: marketAdminId } });
        if (!marketAdmin)
            throw new common_1.NotFoundException('Market Admin not found');
        return this.prisma.adminMarket.upsert({
            where: { marketAdminId_citySlug_marketArea: { marketAdminId, citySlug: dto.citySlug, marketArea: dto.marketArea } },
            create: { marketAdminId, ...dto },
            update: { centerLat: dto.centerLat, centerLon: dto.centerLon, radiusKm: dto.radiusKm, isActive: true },
        });
    }
    async getMarketAdminTerritories(marketAdminId) {
        return this.prisma.adminMarket.findMany({ where: { marketAdminId, isActive: true } });
    }
    async getAssignedShops(marketAdminId, page, limit) {
        const skip = (page - 1) * limit;
        const territories = await this.getMarketAdminTerritories(marketAdminId);
        if (territories.length === 0)
            return { data: [], total: 0, page, limit };
        const citySlugs = [...new Set(territories.map(t => t.citySlug))];
        const [shops, total] = await Promise.all([
            this.prisma.shop.findMany({
                where: { city: { in: citySlugs } },
                skip,
                take: limit,
                include: { owner: { select: { firstName: true, phone: true } } },
            }),
            this.prisma.shop.count({ where: { city: { in: citySlugs } } })
        ]);
        return { data: shops, total, page, limit };
    }
    async getAssignedRiders(marketAdminId, page, limit) {
        const skip = (page - 1) * limit;
        const territories = await this.getMarketAdminTerritories(marketAdminId);
        if (territories.length === 0)
            return { data: [], total: 0, page, limit };
        const citySlugs = [...new Set(territories.map(t => t.citySlug))];
        const riders = await this.prisma.deliveryPartner.findMany({
            skip, take: limit,
            include: { user: { select: { firstName: true, phone: true, addresses: true } } },
        });
        const total = await this.prisma.deliveryPartner.count();
        return { data: riders, total, page, limit };
    }
    async updateDistrictAdminPermissions(districtAdminId, dto) {
        const existing = await this.prisma.adminPermission.findFirst({ where: { districtAdminId } });
        if (!existing)
            throw new common_1.NotFoundException('Permissions not found for this District Admin');
        return this.prisma.adminPermission.update({ where: { id: existing.id }, data: dto });
    }
    async updateMarketAdminPermissions(marketAdminId, dto) {
        const existing = await this.prisma.adminPermission.findFirst({ where: { marketAdminId } });
        if (!existing)
            throw new common_1.NotFoundException('Permissions not found for this Market Admin');
        return this.prisma.adminPermission.update({ where: { id: existing.id }, data: dto });
    }
    async getDistrictAdminPerformance(districtAdminId, startDate, endDate) {
        const districtAdmin = await this.prisma.districtAdmin.findUnique({
            where: { id: districtAdminId },
            include: { marketAdmins: { select: { id: true, marketName: true } } },
        });
        if (!districtAdmin)
            throw new common_1.NotFoundException('District Admin not found');
        const marketAdminIds = districtAdmin.marketAdmins.map(m => m.id);
        const territories = await this.prisma.adminMarket.findMany({
            where: { marketAdminId: { in: marketAdminIds } },
            select: { citySlug: true },
        });
        const citySlugs = [...new Set(territories.map(t => t.citySlug))];
        const [revenue, shopCount, riderDeposits] = await Promise.all([
            this.prisma.order.aggregate({
                _sum: { totalAmount: true },
                _count: { id: true },
                where: {
                    status: 'DELIVERED',
                    createdAt: { gte: startDate, lte: endDate },
                    shop: { city: { in: citySlugs } },
                },
            }),
            this.prisma.shop.count({ where: { city: { in: citySlugs }, isActive: true } }),
            this.prisma.riderDeposit.aggregate({
                _sum: { totalAmount: true },
                _count: { id: true },
                where: { status: 'VERIFIED', createdAt: { gte: startDate, lte: endDate } },
            }),
        ]);
        return {
            districtAdmin: { id: districtAdminId, name: districtAdmin.districtName },
            territory: { citySlugs, marketAdminCount: marketAdminIds.length },
            performance: {
                revenue: revenue._sum.totalAmount || 0,
                totalOrders: revenue._count.id,
                activeShops: shopCount,
                verifiedCashDeposits: riderDeposits._count.id,
                verifiedCashAmount: riderDeposits._sum.totalAmount || 0,
            },
        };
    }
};
exports.FranchiseService = FranchiseService;
exports.FranchiseService = FranchiseService = FranchiseService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService])
], FranchiseService);
//# sourceMappingURL=franchise.service.js.map