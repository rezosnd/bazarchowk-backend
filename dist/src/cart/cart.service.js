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
exports.CartService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let CartService = class CartService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getCart(userId) {
        let cart = await this.prisma.cart.findUnique({
            where: { userId },
            include: {
                items: {
                    include: {
                        productVariant: {
                            include: { product: { include: { shop: true, images: { where: { isPrimary: true } } } } },
                        },
                    },
                    orderBy: { createdAt: 'desc' },
                },
            },
        });
        if (!cart) {
            cart = await this.prisma.cart.create({
                data: { userId },
                include: { items: { include: { productVariant: { include: { product: { include: { shop: true, images: true } } } } } } },
            });
        }
        return cart;
    }
    async addToCart(userId, dto) {
        const variant = await this.prisma.productVariant.findUnique({ where: { id: dto.productVariantId } });
        if (!variant)
            throw new common_1.NotFoundException('Product variant not found');
        if (!variant.isActive)
            throw new common_1.BadRequestException('Product is currently unavailable');
        const cart = await this.getCart(userId);
        const existingItem = await this.prisma.cartItem.findUnique({
            where: { cartId_productVariantId: { cartId: cart.id, productVariantId: dto.productVariantId } },
        });
        const newQuantity = existingItem ? existingItem.quantity + dto.quantity : dto.quantity;
        if (variant.stock < newQuantity) {
            throw new common_1.BadRequestException(`Only \${variant.stock} items left in stock`);
        }
        if (existingItem) {
            return this.prisma.cartItem.update({
                where: { id: existingItem.id },
                data: { quantity: newQuantity },
            });
        }
        return this.prisma.cartItem.create({
            data: {
                cartId: cart.id,
                productVariantId: dto.productVariantId,
                quantity: dto.quantity,
            },
        });
    }
    async updateQuantity(userId, itemId, dto) {
        const cart = await this.getCart(userId);
        const item = await this.prisma.cartItem.findUnique({
            where: { id: itemId },
            include: { productVariant: true },
        });
        if (!item || item.cartId !== cart.id) {
            throw new common_1.NotFoundException('Cart item not found');
        }
        if (item.productVariant.stock < dto.quantity) {
            throw new common_1.BadRequestException(`Only \${item.productVariant.stock} items left in stock`);
        }
        return this.prisma.cartItem.update({
            where: { id: itemId },
            data: { quantity: dto.quantity },
        });
    }
    async removeItem(userId, itemId) {
        const cart = await this.getCart(userId);
        const item = await this.prisma.cartItem.findUnique({ where: { id: itemId } });
        if (!item || item.cartId !== cart.id) {
            throw new common_1.NotFoundException('Cart item not found');
        }
        return this.prisma.cartItem.delete({ where: { id: itemId } });
    }
    async clearCart(userId) {
        const cart = await this.getCart(userId);
        return this.prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
    }
};
exports.CartService = CartService;
exports.CartService = CartService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CartService);
//# sourceMappingURL=cart.service.js.map