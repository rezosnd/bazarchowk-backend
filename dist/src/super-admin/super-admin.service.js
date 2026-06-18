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
exports.SuperAdminService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let SuperAdminService = class SuperAdminService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getPlatformOverview() {
        try {
            const [totalUsers, totalShops, totalOrders, totalRevenue, pendingShopVerifications, pendingAdApprovals, activeDeliveryPartners, openSupportTickets, recentFraudLogs,] = await Promise.all([
                this.prisma.user.count({ where: { deletedAt: null } }),
                this.prisma.shop.count(),
                this.prisma.order.count(),
                this.prisma.order.aggregate({ _sum: { totalAmount: true }, where: { status: 'DELIVERED' } }),
                this.prisma.shop.count({ where: { isVerified: false, isActive: true } }),
                this.prisma.advertisement.count({ where: { status: 'PENDING' } }),
                this.prisma.deliveryPartner.count({ where: { isOnline: true } }),
                this.prisma.supportTicket.count({ where: { status: { in: ['OPEN', 'IN_PROGRESS'] } } }),
                this.prisma.fraudLog.findMany({ orderBy: { createdAt: 'desc' }, take: 5 }),
            ]);
            return {
                users: { total: totalUsers },
                shops: { total: totalShops, pendingVerification: pendingShopVerifications },
                orders: { total: totalOrders },
                revenue: { total: totalRevenue._sum.totalAmount || 0 },
                ads: { pendingApproval: pendingAdApprovals },
                delivery: { onlinePartners: activeDeliveryPartners },
                support: { openTickets: openSupportTickets },
                recentFraudAlerts: recentFraudLogs,
            };
        }
        catch (error) {
            throw new common_1.InternalServerErrorException('Failed to retrieve dashboard overview');
        }
    }
    async getAllUsers(page, limit, search) {
        const skip = (page - 1) * limit;
        const where = { deletedAt: null };
        if (search) {
            where.OR = [
                { email: { contains: search, mode: 'insensitive' } },
                { phone: { contains: search } },
                { firstName: { contains: search, mode: 'insensitive' } },
            ];
        }
        const [users, total] = await Promise.all([
            this.prisma.user.findMany({
                where, skip, take: limit,
                include: { role: true, _count: { select: { customerOrders: true, shops: true } } },
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.user.count({ where }),
        ]);
        return { data: users, total, page, limit };
    }
    async banUser(userId) {
        const user = await this.prisma.user.findUnique({ where: { id: userId } });
        if (!user)
            throw new common_1.NotFoundException('User not found');
        return this.prisma.user.update({
            where: { id: userId },
            data: { isActive: false },
        });
    }
    async unbanUser(userId) {
        const user = await this.prisma.user.findUnique({ where: { id: userId } });
        if (!user)
            throw new common_1.NotFoundException('User not found');
        return this.prisma.user.update({
            where: { id: userId },
            data: { isActive: true },
        });
    }
    async getAllShops(page, limit, verified) {
        const skip = (page - 1) * limit;
        const where = {};
        if (verified !== undefined)
            where.isVerified = verified;
        const [shops, total] = await Promise.all([
            this.prisma.shop.findMany({
                where, skip, take: limit,
                include: {
                    owner: { select: { id: true, firstName: true, email: true, phone: true } },
                    _count: { select: { products: true, orders: true } },
                },
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.shop.count({ where }),
        ]);
        return { data: shops, total, page, limit };
    }
    async verifyShop(shopId) {
        const shop = await this.prisma.shop.findUnique({ where: { id: shopId } });
        if (!shop)
            throw new common_1.NotFoundException('Shop not found');
        return this.prisma.shop.update({
            where: { id: shopId },
            data: { isVerified: true },
        });
    }
    async suspendShop(shopId) {
        const shop = await this.prisma.shop.findUnique({ where: { id: shopId } });
        if (!shop)
            throw new common_1.NotFoundException('Shop not found');
        return this.prisma.shop.update({
            where: { id: shopId },
            data: { isActive: false },
        });
    }
    async getRevenueReport(startDate, endDate, groupBy = 'day') {
        const orders = await this.prisma.order.groupBy({
            by: ['createdAt'],
            _sum: { totalAmount: true },
            _count: { id: true },
            where: {
                status: 'DELIVERED',
                createdAt: { gte: startDate, lte: endDate },
            },
            orderBy: { createdAt: 'asc' },
        });
        const topShops = await this.prisma.order.groupBy({
            by: ['shopId'],
            _sum: { totalAmount: true },
            _count: { id: true },
            where: { status: 'DELIVERED', createdAt: { gte: startDate, lte: endDate } },
            orderBy: { _sum: { totalAmount: 'desc' } },
            take: 10,
        });
        return { dailyRevenue: orders, topShops };
    }
    async getPendingAds() {
        return this.prisma.advertisement.findMany({
            where: { status: 'PENDING' },
            include: { shop: { select: { id: true, name: true, city: true } } },
            orderBy: { createdAt: 'asc' },
        });
    }
    async approveAd(adId) {
        const ad = await this.prisma.advertisement.findUnique({ where: { id: adId } });
        if (!ad)
            throw new common_1.NotFoundException('Advertisement not found');
        return this.prisma.advertisement.update({
            where: { id: adId },
            data: { status: 'ACTIVE', startDate: new Date() },
        });
    }
    async rejectAd(adId) {
        const ad = await this.prisma.advertisement.findUnique({ where: { id: adId } });
        if (!ad)
            throw new common_1.NotFoundException('Advertisement not found');
        return this.prisma.advertisement.update({
            where: { id: adId },
            data: { status: 'REJECTED' },
        });
    }
    async getDeliveryNetwork(page, limit) {
        const skip = (page - 1) * limit;
        const [partners, total] = await Promise.all([
            this.prisma.deliveryPartner.findMany({
                skip, take: limit,
                include: {
                    user: { select: { firstName: true, lastName: true, phone: true, email: true } },
                    _count: { select: { deliveries: true } },
                },
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.deliveryPartner.count(),
        ]);
        return { data: partners, total, page, limit };
    }
    async getFraudLogs(page, limit, resolved) {
        const skip = (page - 1) * limit;
        const where = {};
        if (resolved !== undefined)
            where.isResolved = resolved;
        const [logs, total] = await Promise.all([
            this.prisma.fraudLog.findMany({
                where, skip, take: limit,
                include: { user: { select: { firstName: true, email: true, phone: true } } },
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.fraudLog.count({ where }),
        ]);
        return { data: logs, total, page, limit };
    }
    async resolveFraudLog(fraudLogId) {
        const log = await this.prisma.fraudLog.findUnique({ where: { id: fraudLogId } });
        if (!log)
            throw new common_1.NotFoundException('Fraud log not found');
        return this.prisma.fraudLog.update({
            where: { id: fraudLogId },
            data: { isResolved: true },
        });
    }
    async createMarket(dto) {
        const village = await this.prisma.village.findUnique({ where: { id: dto.villageId } });
        if (!village)
            throw new common_1.NotFoundException('Village not found');
        return this.prisma.market.create({
            data: dto
        });
    }
    async getMarkets(page, limit, search) {
        const skip = (page - 1) * limit;
        const where = {};
        if (search) {
            where.name = { contains: search, mode: 'insensitive' };
        }
        const [markets, total] = await Promise.all([
            this.prisma.market.findMany({ where, skip, take: limit, include: { village: true } }),
            this.prisma.market.count({ where })
        ]);
        return { data: markets, total, page, limit };
    }
    async updateMarket(id, dto) {
        const market = await this.prisma.market.findUnique({ where: { id } });
        if (!market)
            throw new common_1.NotFoundException('Market not found');
        return this.prisma.market.update({ where: { id }, data: dto });
    }
    async createCityConfig(dto) {
        const existing = await this.prisma.cityConfig.findUnique({ where: { slug: dto.slug } });
        if (existing)
            throw new common_1.BadRequestException('City with this slug already exists');
        return this.prisma.cityConfig.create({ data: dto });
    }
    async getCities(page, limit) {
        const skip = (page - 1) * limit;
        const [cities, total] = await Promise.all([
            this.prisma.cityConfig.findMany({ skip, take: limit }),
            this.prisma.cityConfig.count()
        ]);
        return { data: cities, total, page, limit };
    }
    async recordAction(adminId, actionType, targetId, targetType, reason, metadata, ipAddress) {
        return this.prisma.superAdminAction.create({
            data: {
                adminId,
                actionType,
                targetId,
                targetType,
                reason,
                metadata: metadata ? metadata : undefined,
                ipAddress,
            }
        });
    }
    async getAdminActions(page, limit) {
        const skip = (page - 1) * limit;
        const [actions, total] = await Promise.all([
            this.prisma.superAdminAction.findMany({
                skip, take: limit,
                include: { admin: { select: { firstName: true, lastName: true, email: true } } },
                orderBy: { createdAt: 'desc' }
            }),
            this.prisma.superAdminAction.count()
        ]);
        return { data: actions, total, page, limit };
    }
    async generatePlatformReport(adminId, title, reportType, startDate, endDate, data) {
        return this.prisma.platformReport.create({
            data: {
                title,
                reportType,
                data,
                generatedBy: adminId,
                startDate,
                endDate
            }
        });
    }
    async getPlatformReports(page, limit, reportType) {
        const skip = (page - 1) * limit;
        const where = {};
        if (reportType)
            where.reportType = reportType;
        const [reports, total] = await Promise.all([
            this.prisma.platformReport.findMany({
                where, skip, take: limit,
                include: { generator: { select: { firstName: true, lastName: true } } },
                orderBy: { createdAt: 'desc' }
            }),
            this.prisma.platformReport.count({ where })
        ]);
        return { data: reports, total, page, limit };
    }
    async getOperationalLogs(page, limit, severity, moduleName) {
        const skip = (page - 1) * limit;
        const where = {};
        if (severity)
            where.severity = severity;
        if (moduleName)
            where.module = moduleName;
        const [logs, total] = await Promise.all([
            this.prisma.operationalLog.findMany({
                where, skip, take: limit,
                orderBy: { createdAt: 'desc' }
            }),
            this.prisma.operationalLog.count({ where })
        ]);
        return { data: logs, total, page, limit };
    }
    async resolveOperationalLog(id) {
        const log = await this.prisma.operationalLog.findUnique({ where: { id } });
        if (!log)
            throw new common_1.NotFoundException('Operational log not found');
        return this.prisma.operationalLog.update({
            where: { id },
            data: { isResolved: true }
        });
    }
    async getCashCollections(page, limit, status) {
        const skip = (page - 1) * limit;
        const where = {};
        if (status)
            where.status = status;
        const [collections, total] = await Promise.all([
            this.prisma.cashCollection.findMany({
                where, skip, take: limit,
                include: {
                    rider: { select: { firstName: true, lastName: true, phone: true } }
                },
                orderBy: { createdAt: 'desc' }
            }),
            this.prisma.cashCollection.count({ where })
        ]);
        return { data: collections, total, page, limit };
    }
};
exports.SuperAdminService = SuperAdminService;
exports.SuperAdminService = SuperAdminService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], SuperAdminService);
//# sourceMappingURL=super-admin.service.js.map