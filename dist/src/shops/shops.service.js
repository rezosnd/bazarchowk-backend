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
var ShopsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShopsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
let ShopsService = ShopsService_1 = class ShopsService {
    prisma;
    notifications;
    logger = new common_1.Logger(ShopsService_1.name);
    constructor(prisma, notifications) {
        this.prisma = prisma;
        this.notifications = notifications;
    }
    async create(ownerId, createShopDto) {
        const shop = await this.prisma.shop.create({
            data: { ...createShopDto, ownerId },
        });
        const ownerRole = await this.prisma.role.findUnique({ where: { name: 'SHOP_OWNER' } });
        if (ownerRole) {
            await this.prisma.user.update({ where: { id: ownerId }, data: { roleId: ownerRole.id } });
        }
        await this.notifications.sendInAppNotification(ownerId, 'Shop Created', `Your shop "${shop.name}" has been registered. Please upload documents for verification.`, 'SYSTEM');
        return shop;
    }
    async findAll() {
        return this.prisma.shop.findMany({ include: { timings: true } });
    }
    async findOne(id) {
        const shop = await this.prisma.shop.findUnique({
            where: { id },
            include: { timings: true, documents: true, holidays: true },
        });
        if (!shop)
            throw new common_1.NotFoundException('Shop not found');
        return {
            ...shop,
            status: this.computeShopStatus(shop.timings, shop.holidays),
        };
    }
    computeShopStatus(timings, holidays) {
        const now = new Date();
        const todayIST = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }));
        const dayOfWeek = todayIST.getDay();
        const todayDateStr = todayIST.toISOString().split('T')[0];
        const holiday = holidays.find(h => {
            const hDate = new Date(h.date).toISOString().split('T')[0];
            return hDate === todayDateStr;
        });
        if (holiday) {
            return {
                isOpen: false,
                label: 'CLOSED',
                reason: holiday.reason ? `Holiday: ${holiday.reason}` : 'Closed Today',
                isHoliday: true,
            };
        }
        const timing = timings.find(t => t.dayOfWeek === dayOfWeek);
        if (!timing || timing.isClosed) {
            const dayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dayOfWeek];
            return {
                isOpen: false,
                label: 'CLOSED',
                reason: `Closed on ${dayName}s`,
                isHoliday: false,
            };
        }
        const [openH, openM] = timing.openTime.split(':').map(Number);
        const [closeH, closeM] = timing.closeTime.split(':').map(Number);
        const currentMinutes = todayIST.getHours() * 60 + todayIST.getMinutes();
        const openMinutes = openH * 60 + openM;
        const closeMinutes = closeH * 60 + closeM;
        const isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;
        return {
            isOpen,
            label: isOpen ? 'OPEN' : 'CLOSED',
            openTime: timing.openTime,
            closeTime: timing.closeTime,
            reason: isOpen
                ? `Open until ${timing.closeTime}`
                : currentMinutes < openMinutes
                    ? `Opens at ${timing.openTime}`
                    : `Closed. Opens tomorrow`,
            isHoliday: false,
        };
    }
    async update(id, ownerId, updateShopDto, isAdmin = false) {
        const shop = await this.findOne(id);
        if (!isAdmin && shop.ownerId !== ownerId) {
            throw new common_1.ForbiddenException('You do not have permission to edit this shop');
        }
        return this.prisma.shop.update({ where: { id }, data: updateShopDto });
    }
    async verifyShop(id, adminId, isVerified) {
        const shop = await this.findOne(id);
        const updated = await this.prisma.shop.update({ where: { id }, data: { isVerified } });
        const statusText = isVerified ? 'verified' : 'unverified';
        await this.notifications.sendInAppNotification(shop.ownerId, 'Shop Verification Status', `Your shop "${shop.name}" has been ${statusText} by an admin.`, 'SYSTEM');
        return updated;
    }
    async upsertTiming(shopId, ownerId, timingDto) {
        const shop = await this.prisma.shop.findUnique({ where: { id: shopId } });
        if (!shop)
            throw new common_1.NotFoundException('Shop not found');
        if (shop.ownerId !== ownerId)
            throw new common_1.ForbiddenException('Not your shop');
        const existing = await this.prisma.shopTiming.findUnique({
            where: { shopId_dayOfWeek: { shopId, dayOfWeek: timingDto.dayOfWeek } },
        });
        if (existing) {
            return this.prisma.shopTiming.update({
                where: { id: existing.id },
                data: timingDto,
            });
        }
        return this.prisma.shopTiming.create({ data: { ...timingDto, shopId } });
    }
    async bulkUpsertTimings(shopId, ownerId, dto) {
        const shop = await this.prisma.shop.findUnique({ where: { id: shopId } });
        if (!shop)
            throw new common_1.NotFoundException('Shop not found');
        if (shop.ownerId !== ownerId)
            throw new common_1.ForbiddenException('Not your shop');
        const days = dto.timings.map(t => t.dayOfWeek);
        const uniqueDays = new Set(days);
        if (uniqueDays.size !== days.length) {
            throw new common_1.BadRequestException('Duplicate days found in timing array');
        }
        const results = await this.prisma.$transaction(dto.timings.map(timing => this.prisma.shopTiming.upsert({
            where: { shopId_dayOfWeek: { shopId, dayOfWeek: timing.dayOfWeek } },
            create: { shopId, ...timing },
            update: timing,
        })));
        this.logger.log(`Shop ${shopId} bulk updated ${dto.timings.length} day timings`);
        return results;
    }
    async getTimings(shopId) {
        const timings = await this.prisma.shopTiming.findMany({
            where: { shopId },
            orderBy: { dayOfWeek: 'asc' },
        });
        const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        return timings.map(t => ({
            ...t,
            dayName: days[t.dayOfWeek],
            status: t.isClosed ? 'Closed' : `${t.openTime} – ${t.closeTime}`,
        }));
    }
    async addHoliday(shopId, ownerId, dto) {
        const shop = await this.prisma.shop.findUnique({ where: { id: shopId } });
        if (!shop)
            throw new common_1.NotFoundException('Shop not found');
        if (shop.ownerId !== ownerId)
            throw new common_1.ForbiddenException('Not your shop');
        const date = new Date(dto.date);
        if (isNaN(date.getTime()))
            throw new common_1.BadRequestException('Invalid date format');
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (date < today)
            throw new common_1.BadRequestException('Cannot mark past dates as holidays');
        return this.prisma.shopHoliday.upsert({
            where: { shopId_date: { shopId, date } },
            create: { shopId, date, reason: dto.reason },
            update: { reason: dto.reason },
        });
    }
    async getHolidays(shopId) {
        return this.prisma.shopHoliday.findMany({
            where: {
                shopId,
                date: { gte: new Date() },
            },
            orderBy: { date: 'asc' },
        });
    }
    async removeHoliday(shopId, ownerId, holidayId) {
        const shop = await this.prisma.shop.findUnique({ where: { id: shopId } });
        if (!shop)
            throw new common_1.NotFoundException('Shop not found');
        if (shop.ownerId !== ownerId)
            throw new common_1.ForbiddenException('Not your shop');
        const holiday = await this.prisma.shopHoliday.findUnique({ where: { id: holidayId } });
        if (!holiday)
            throw new common_1.NotFoundException('Holiday not found');
        if (holiday.shopId !== shopId)
            throw new common_1.ForbiddenException('Not your holiday entry');
        return this.prisma.shopHoliday.delete({ where: { id: holidayId } });
    }
    async addDocument(shopId, ownerId, docDto) {
        const shop = await this.prisma.shop.findUnique({ where: { id: shopId } });
        if (!shop)
            throw new common_1.NotFoundException('Shop not found');
        if (shop.ownerId !== ownerId)
            throw new common_1.ForbiddenException('Not your shop');
        return this.prisma.shopDocument.create({ data: { ...docDto, shopId } });
    }
    async verifyDocument(documentId, isVerified) {
        const doc = await this.prisma.shopDocument.findUnique({
            where: { id: documentId },
            include: { shop: true },
        });
        if (!doc)
            throw new common_1.NotFoundException('Document not found');
        const updatedDoc = await this.prisma.shopDocument.update({
            where: { id: documentId },
            data: { isVerified },
        });
        await this.notifications.sendInAppNotification(doc.shop.ownerId, 'Document Verified', `Your document ${doc.documentType} for shop "${doc.shop.name}" has been verified.`, 'SYSTEM');
        return updatedDoc;
    }
    async isShopOpenOnDate(shopId, date) {
        const checkDate = new Date(date);
        checkDate.setHours(0, 0, 0, 0);
        const checkDateStr = checkDate.toISOString().split('T')[0];
        const holiday = await this.prisma.shopHoliday.findFirst({
            where: {
                shopId,
                date: {
                    gte: checkDate,
                    lt: new Date(checkDate.getTime() + 86400000),
                },
            },
        });
        if (holiday) {
            return { isOpen: false, reason: holiday.reason ? `Holiday: ${holiday.reason}` : 'Shop is closed on this date' };
        }
        const dayOfWeek = checkDate.getDay();
        const timing = await this.prisma.shopTiming.findUnique({
            where: { shopId_dayOfWeek: { shopId, dayOfWeek } },
        });
        if (!timing || timing.isClosed) {
            const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
            return { isOpen: false, reason: `Shop is closed on ${days[dayOfWeek]}s` };
        }
        return { isOpen: true };
    }
};
exports.ShopsService = ShopsService;
exports.ShopsService = ShopsService = ShopsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService])
], ShopsService);
//# sourceMappingURL=shops.service.js.map