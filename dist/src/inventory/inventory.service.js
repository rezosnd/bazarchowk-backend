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
exports.InventoryService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
const update_stock_dto_1 = require("./dto/update-stock.dto");
let InventoryService = class InventoryService {
    prisma;
    notifications;
    constructor(prisma, notifications) {
        this.prisma = prisma;
        this.notifications = notifications;
    }
    async initializeInventory(productVariantId, shopId, initialQuantity = 0, threshold = 5) {
        const existing = await this.prisma.inventory.findUnique({ where: { productVariantId } });
        if (existing) {
            return existing;
        }
        const inventory = await this.prisma.inventory.create({
            data: {
                productVariantId,
                shopId,
                quantity: initialQuantity,
                lowStockThreshold: threshold,
            },
        });
        await this.prisma.productVariant.update({
            where: { id: productVariantId },
            data: { stock: initialQuantity },
        });
        return inventory;
    }
    async getInventory(inventoryId, ownerId) {
        const inventory = await this.prisma.inventory.findUnique({
            where: { id: inventoryId },
            include: { logs: { orderBy: { createdAt: 'desc' }, take: 10 }, shop: true },
        });
        if (!inventory)
            throw new common_1.NotFoundException('Inventory not found');
        if (inventory.shop.ownerId !== ownerId)
            throw new common_1.ForbiddenException('Not allowed');
        return inventory;
    }
    async updateStock(inventoryId, ownerId, updateDto) {
        const inventory = await this.prisma.inventory.findUnique({
            where: { id: inventoryId },
            include: { shop: true, productVariant: true },
        });
        if (!inventory)
            throw new common_1.NotFoundException('Inventory not found');
        if (inventory.shop.ownerId !== ownerId)
            throw new common_1.ForbiddenException('Not allowed');
        const newQuantity = inventory.quantity + updateDto.delta;
        if (newQuantity < 0) {
            throw new common_1.BadRequestException('Insufficient stock');
        }
        const [updatedInventory] = await this.prisma.$transaction([
            this.prisma.inventory.update({
                where: { id: inventoryId },
                data: { quantity: newQuantity },
            }),
            this.prisma.inventoryLog.create({
                data: {
                    inventoryId,
                    userId: ownerId,
                    type: updateDto.type,
                    quantity: updateDto.delta,
                    reason: updateDto.reason,
                    referenceId: updateDto.referenceId,
                },
            }),
            this.prisma.productVariant.update({
                where: { id: inventory.productVariantId },
                data: { stock: newQuantity },
            }),
        ]);
        await this.checkLowStockAlert(updatedInventory);
        return updatedInventory;
    }
    async setStock(inventoryId, ownerId, setDto) {
        const inventory = await this.prisma.inventory.findUnique({
            where: { id: inventoryId },
            include: { shop: true },
        });
        if (!inventory)
            throw new common_1.NotFoundException('Inventory not found');
        if (inventory.shop.ownerId !== ownerId)
            throw new common_1.ForbiddenException('Not allowed');
        const delta = setDto.quantity - inventory.quantity;
        const [updatedInventory] = await this.prisma.$transaction([
            this.prisma.inventory.update({
                where: { id: inventoryId },
                data: { quantity: setDto.quantity },
            }),
            this.prisma.inventoryLog.create({
                data: {
                    inventoryId,
                    userId: ownerId,
                    type: update_stock_dto_1.InventoryLogType.ADJUSTMENT,
                    quantity: delta,
                    reason: setDto.reason || 'Manual stock override',
                },
            }),
            this.prisma.productVariant.update({
                where: { id: inventory.productVariantId },
                data: { stock: setDto.quantity },
            }),
        ]);
        await this.checkLowStockAlert(updatedInventory);
        return updatedInventory;
    }
    async checkLowStockAlert(inventory) {
        if (inventory.quantity <= inventory.lowStockThreshold) {
            const shop = await this.prisma.shop.findUnique({ where: { id: inventory.shopId } });
            if (shop) {
                await this.notifications.sendInAppNotification(shop.ownerId, 'Low Stock Alert', `A product in your shop "\${shop.name}" is running low on stock (Quantity: \${inventory.quantity}).`, 'SYSTEM');
            }
        }
    }
};
exports.InventoryService = InventoryService;
exports.InventoryService = InventoryService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService])
], InventoryService);
//# sourceMappingURL=inventory.service.js.map