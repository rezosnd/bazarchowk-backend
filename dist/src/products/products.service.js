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
exports.ProductsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
let ProductsService = class ProductsService {
    prisma;
    notifications;
    constructor(prisma, notifications) {
        this.prisma = prisma;
        this.notifications = notifications;
    }
    async createProduct(ownerId, createProductDto) {
        const shop = await this.prisma.shop.findUnique({ where: { id: createProductDto.shopId } });
        if (!shop)
            throw new common_1.NotFoundException('Shop not found');
        if (shop.ownerId !== ownerId)
            throw new common_1.ForbiddenException('You do not own this shop');
        const product = await this.prisma.product.create({
            data: createProductDto,
        });
        await this.notifications.sendInAppNotification(ownerId, 'Product Added', `Your product "\${product.name}" was successfully added to your catalog.`, 'SYSTEM');
        return product;
    }
    async findAll(shopId, query) {
        const whereClause = {};
        if (shopId)
            whereClause.shopId = shopId;
        if (query) {
            whereClause.OR = [
                { name: { contains: query, mode: 'insensitive' } },
                { description: { contains: query, mode: 'insensitive' } },
                { searchTerms: { contains: query, mode: 'insensitive' } },
            ];
        }
        return this.prisma.product.findMany({
            where: whereClause,
            include: {
                images: { where: { isPrimary: true }, take: 1 },
                variants: true,
            },
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(id) {
        const product = await this.prisma.product.findUnique({
            where: { id },
            include: {
                images: true,
                variants: true,
                category: true,
                shop: true,
            },
        });
        if (!product)
            throw new common_1.NotFoundException('Product not found');
        return product;
    }
    async updateProduct(id, ownerId, updateProductDto) {
        const product = await this.findOne(id);
        if (product.shop.ownerId !== ownerId) {
            throw new common_1.ForbiddenException('You do not own this product');
        }
        return this.prisma.product.update({
            where: { id },
            data: updateProductDto,
        });
    }
    async addVariant(productId, ownerId, variantDto) {
        const product = await this.findOne(productId);
        if (product.shop.ownerId !== ownerId) {
            throw new common_1.ForbiddenException('You do not own this product');
        }
        const existing = await this.prisma.productVariant.findUnique({ where: { sku: variantDto.sku } });
        if (existing) {
            throw new common_1.ConflictException('A variant with this SKU already exists');
        }
        return this.prisma.productVariant.create({
            data: {
                ...variantDto,
                productId,
            },
        });
    }
    async addImage(productId, ownerId, imageDto) {
        const product = await this.findOne(productId);
        if (product.shop.ownerId !== ownerId) {
            throw new common_1.ForbiddenException('You do not own this product');
        }
        if (imageDto.isPrimary) {
            await this.prisma.productImage.updateMany({
                where: { productId, isPrimary: true },
                data: { isPrimary: false },
            });
        }
        return this.prisma.productImage.create({
            data: {
                ...imageDto,
                productId,
            },
        });
    }
};
exports.ProductsService = ProductsService;
exports.ProductsService = ProductsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService])
], ProductsService);
//# sourceMappingURL=products.service.js.map