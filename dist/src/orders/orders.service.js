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
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
const client_1 = require("@prisma/client");
const realtime_gateway_1 = require("../realtime/realtime.gateway");
let OrdersService = class OrdersService {
    prisma;
    notifications;
    realtime;
    constructor(prisma, notifications, realtime) {
        this.prisma = prisma;
        this.notifications = notifications;
        this.realtime = realtime;
    }
    generateOrderNumber() {
        return 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase();
    }
    async createOrder(customerId, createDto) {
        const [cart, deliveryAddress] = await Promise.all([
            this.prisma.cart.findUnique({
                where: { userId: customerId },
                include: { items: { include: { productVariant: { include: { product: true } } } } }
            }),
            this.prisma.address.findUnique({
                where: { id: createDto.deliveryAddressId }
            })
        ]);
        if (!deliveryAddress || deliveryAddress.userId !== customerId) {
            throw new common_1.BadRequestException('Invalid delivery address');
        }
        if (!cart || cart.items.length === 0) {
            throw new common_1.BadRequestException('Your cart is empty');
        }
        const shopItems = cart.items.filter(item => item.productVariant.product.shopId === createDto.shopId);
        if (shopItems.length === 0) {
            throw new common_1.BadRequestException('No items in your cart from this shop');
        }
        let totalAmount = 0;
        const orderItemsData = [];
        for (const item of shopItems) {
            if (item.productVariant.stock < item.quantity) {
                throw new common_1.BadRequestException(`Insufficient stock for \${item.productVariant.name}`);
            }
            totalAmount += (item.productVariant.price * item.quantity);
            orderItemsData.push({
                productVariantId: item.productVariant.id,
                quantity: item.quantity,
                priceAtTime: item.productVariant.price,
            });
        }
        const orderNumber = this.generateOrderNumber();
        const order = await this.prisma.$transaction(async (prisma) => {
            const newOrder = await prisma.order.create({
                data: {
                    orderNumber,
                    customerId,
                    shopId: createDto.shopId,
                    deliveryAddressId: createDto.deliveryAddressId,
                    paymentMethod: createDto.paymentMethod,
                    paymentStatus: client_1.PaymentStatus.PENDING,
                    status: client_1.OrderStatus.PLACED,
                    totalAmount,
                    items: {
                        create: orderItemsData,
                    },
                    statusHistory: {
                        create: {
                            status: client_1.OrderStatus.PLACED,
                            notes: 'Order placed by customer',
                            createdBy: customerId,
                        }
                    }
                },
                include: { shop: true, customer: true }
            });
            for (const item of shopItems) {
                await prisma.productVariant.update({
                    where: { id: item.productVariantId },
                    data: { stock: { decrement: item.quantity } }
                });
                const inventory = await prisma.inventory.findUnique({ where: { productVariantId: item.productVariantId } });
                if (inventory) {
                    await prisma.inventory.update({
                        where: { id: inventory.id },
                        data: { quantity: { decrement: item.quantity } }
                    });
                    await prisma.inventoryLog.create({
                        data: {
                            inventoryId: inventory.id,
                            userId: customerId,
                            type: 'SALE',
                            quantity: -item.quantity,
                            reason: 'Order placed',
                            referenceId: newOrder.id,
                        }
                    });
                }
                await prisma.cartItem.delete({ where: { id: item.id } });
            }
            return newOrder;
        });
        await this.notifications.sendInAppNotification(order.shop.ownerId, 'New Order Received', `You have a new order (\${order.orderNumber}) for ₹\${order.totalAmount}`, 'ORDER');
        return order;
    }
    async getCustomerOrders(customerId) {
        return this.prisma.order.findMany({
            where: { customerId },
            include: { shop: true, items: { include: { productVariant: true } }, statusHistory: { orderBy: { createdAt: 'desc' } } },
            orderBy: { createdAt: 'desc' }
        });
    }
    async getShopOrders(shopId, ownerId) {
        const shop = await this.prisma.shop.findUnique({ where: { id: shopId } });
        if (!shop || shop.ownerId !== ownerId) {
            throw new common_1.ForbiddenException('Not authorized to view these orders');
        }
        return this.prisma.order.findMany({
            where: { shopId },
            include: { customer: true, items: { include: { productVariant: true } } },
            orderBy: { createdAt: 'desc' }
        });
    }
    async updateOrderStatus(orderId, userId, dto) {
        const order = await this.prisma.order.findUnique({ where: { id: orderId }, include: { shop: true } });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        if (order.shop.ownerId !== userId) {
            throw new common_1.ForbiddenException('Not authorized to update this order');
        }
        const data = {};
        if (dto.paymentStatus)
            data.paymentStatus = dto.paymentStatus;
        if (dto.status)
            data.status = dto.status;
        const updated = await this.prisma.order.update({
            where: { id: orderId },
            data,
        });
        if (dto.status && dto.status !== order.status) {
            await this.prisma.orderStatusHistory.create({
                data: {
                    orderId,
                    status: dto.status,
                    notes: dto.notes,
                    createdBy: userId,
                }
            });
            if (dto.status === client_1.OrderStatus.ACCEPTED) {
                const existingDelivery = await this.prisma.delivery.findUnique({ where: { orderId } });
                if (!existingDelivery) {
                    await this.prisma.delivery.create({
                        data: { orderId }
                    });
                }
            }
            await this.notifications.sendInAppNotification(order.customerId, 'Order Update', `Your order \${order.orderNumber} is now \${dto.status}`, 'ORDER');
            this.realtime.broadcastOrderStatus(order.id, dto.status);
        }
        return updated;
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService,
        realtime_gateway_1.RealtimeGateway])
], OrdersService);
//# sourceMappingURL=orders.service.js.map