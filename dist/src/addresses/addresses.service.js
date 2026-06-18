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
var AddressesService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AddressesService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const prisma_service_1 = require("../prisma/prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
const rxjs_1 = require("rxjs");
let AddressesService = AddressesService_1 = class AddressesService {
    prisma;
    notifications;
    httpService;
    logger = new common_1.Logger(AddressesService_1.name);
    constructor(prisma, notifications, httpService) {
        this.prisma = prisma;
        this.notifications = notifications;
        this.httpService = httpService;
    }
    async create(userId, createAddressDto) {
        if (createAddressDto.isDefault) {
            await this.prisma.address.updateMany({
                where: { userId },
                data: { isDefault: false },
            });
        }
        else {
            const addressCount = await this.prisma.address.count({ where: { userId } });
            if (addressCount === 0) {
                createAddressDto.isDefault = true;
            }
        }
        try {
            const token = process.env.MAPBOX_ACCESS_TOKEN;
            if (token && token !== 'your_mapbox_access_token_here') {
                const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${createAddressDto.longitude},${createAddressDto.latitude}.json?access_token=${token}`;
                const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(url));
                if (response.data && response.data.features.length > 0) {
                    this.logger.log(`Mapbox confirmed coordinates map to: ${response.data.features[0].place_name}`);
                }
            }
        }
        catch (error) {
            this.logger.warn('Failed to verify address via Mapbox', error.message);
        }
        const address = await this.prisma.address.create({
            data: {
                ...createAddressDto,
                userId,
            },
        });
        await this.notifications.sendInAppNotification(userId, 'New Address Added', `You successfully added ${address.title} to your profile.`, 'SYSTEM');
        return address;
    }
    findAll(userId) {
        return this.prisma.address.findMany({
            where: { userId },
            orderBy: [
                { isDefault: 'desc' },
                { createdAt: 'desc' },
            ],
        });
    }
    async findOne(id, userId) {
        const address = await this.prisma.address.findFirst({
            where: { id, userId },
        });
        if (!address) {
            throw new common_1.NotFoundException('Address not found');
        }
        return address;
    }
    async update(id, userId, updateAddressDto) {
        await this.findOne(id, userId);
        if (updateAddressDto.isDefault) {
            await this.prisma.address.updateMany({
                where: { userId },
                data: { isDefault: false },
            });
        }
        return this.prisma.address.update({
            where: { id },
            data: updateAddressDto,
        });
    }
    async remove(id, userId) {
        const address = await this.findOne(id, userId);
        await this.prisma.address.delete({
            where: { id },
        });
        if (address.isDefault) {
            const nextAddress = await this.prisma.address.findFirst({
                where: { userId },
                orderBy: { createdAt: 'desc' },
            });
            if (nextAddress) {
                await this.prisma.address.update({
                    where: { id: nextAddress.id },
                    data: { isDefault: true },
                });
            }
        }
        return { message: 'Address deleted successfully' };
    }
    async setDefault(id, userId) {
        await this.findOne(id, userId);
        await this.prisma.$transaction([
            this.prisma.address.updateMany({
                where: { userId },
                data: { isDefault: false },
            }),
            this.prisma.address.update({
                where: { id },
                data: { isDefault: true },
            }),
        ]);
        return { message: 'Default address updated' };
    }
    async findAddressesWithinRadius(userId, targetLat, targetLng, radiusMeters) {
        const result = await this.prisma.$queryRaw `
      SELECT id, title, "addressLine1", city,
      ST_DistanceSphere(
        ST_MakePoint(longitude, latitude),
        ST_MakePoint(${targetLng}, ${targetLat})
      ) AS distance
      FROM "Address"
      WHERE "userId" = ${userId}
        AND ST_DWithin(
          ST_MakePoint(longitude, latitude)::geography,
          ST_MakePoint(${targetLng}, ${targetLat})::geography,
          ${radiusMeters}
        )
      ORDER BY distance ASC;
    `;
        return result;
    }
};
exports.AddressesService = AddressesService;
exports.AddressesService = AddressesService = AddressesService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService,
        axios_1.HttpService])
], AddressesService);
//# sourceMappingURL=addresses.service.js.map