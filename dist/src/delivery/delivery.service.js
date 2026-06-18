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
exports.DeliveryService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
const realtime_gateway_1 = require("../realtime/realtime.gateway");
const client_1 = require("@prisma/client");
let DeliveryService = class DeliveryService {
    prisma;
    notifications;
    realtime;
    constructor(prisma, notifications, realtime) {
        this.prisma = prisma;
        this.notifications = notifications;
        this.realtime = realtime;
    }
    async getAvailableDeliveries() {
        return this.prisma.delivery.findMany({
            where: { status: client_1.DeliveryStatus.UNASSIGNED },
            include: { order: { include: { shop: true, deliveryAddress: true } } },
        });
    }
    async assignDelivery(deliveryId, deliveryPartnerId) {
        const delivery = await this.prisma.delivery.findUnique({ where: { id: deliveryId }, include: { order: true } });
        if (!delivery)
            throw new common_1.NotFoundException('Delivery not found');
        if (delivery.status !== client_1.DeliveryStatus.UNASSIGNED)
            throw new common_1.BadRequestException('Delivery already assigned');
        const updatedDelivery = await this.prisma.$transaction(async (prisma) => {
            const partner = await prisma.deliveryPartner.findUnique({ where: { id: deliveryPartnerId } });
            if (!partner)
                throw new common_1.NotFoundException('Delivery partner not found');
            const d = await prisma.delivery.update({
                where: { id: deliveryId },
                data: {
                    deliveryPartnerId,
                    status: client_1.DeliveryStatus.ASSIGNED,
                },
                include: { order: true },
            });
            await prisma.order.update({
                where: { id: delivery.orderId },
                data: { riderId: partner.userId },
            });
            return d;
        });
        await this.notifications.sendInAppNotification(updatedDelivery.order.shopId, 'Rider Assigned', `A rider has been assigned to Order \${updatedDelivery.order.orderNumber}`, 'DELIVERY');
        return updatedDelivery;
    }
    async updateDeliveryStatus(deliveryId, partnerUserId, status, proofImageUrl) {
        const delivery = await this.prisma.delivery.findUnique({
            where: { id: deliveryId },
            include: { deliveryPartner: true, order: true }
        });
        if (!delivery)
            throw new common_1.NotFoundException('Delivery not found');
        if (!delivery.deliveryPartner || delivery.deliveryPartner.userId !== partnerUserId) {
            throw new common_1.BadRequestException('Not authorized for this delivery');
        }
        const updated = await this.prisma.delivery.update({
            where: { id: deliveryId },
            data: {
                status,
                ...(proofImageUrl && { proofOfDeliveryImageUrl: proofImageUrl }),
            },
        });
        let orderStatus;
        if (status === client_1.DeliveryStatus.PICKED_UP)
            orderStatus = client_1.OrderStatus.PICKED_UP;
        if (status === client_1.DeliveryStatus.DELIVERED)
            orderStatus = client_1.OrderStatus.DELIVERED;
        if (orderStatus) {
            await this.prisma.order.update({
                where: { id: delivery.orderId },
                data: { status: orderStatus }
            });
            this.realtime.broadcastOrderStatus(delivery.orderId, orderStatus);
            await this.notifications.sendInAppNotification(delivery.order.customerId, 'Delivery Update', `Your order is now \${status}`, 'DELIVERY');
        }
        return updated;
    }
};
exports.DeliveryService = DeliveryService;
exports.DeliveryService = DeliveryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService,
        realtime_gateway_1.RealtimeGateway])
], DeliveryService);
//# sourceMappingURL=delivery.service.js.map