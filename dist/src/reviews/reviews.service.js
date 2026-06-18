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
exports.ReviewsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let ReviewsService = class ReviewsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createReview(userId, dto) {
        if (!dto.shopId && !dto.productId) {
            throw new common_1.BadRequestException('Must provide either shopId or productId');
        }
        if (dto.shopId && dto.productId) {
            throw new common_1.BadRequestException('Cannot provide both shopId and productId in the same review');
        }
        if (dto.shopId) {
            const shop = await this.prisma.shop.findUnique({ where: { id: dto.shopId } });
            if (!shop)
                throw new common_1.NotFoundException('Shop not found');
            const hasOrdered = await this.prisma.order.findFirst({
                where: {
                    customerId: userId,
                    shopId: dto.shopId,
                    status: client_1.OrderStatus.DELIVERED,
                },
            });
            if (!hasOrdered) {
                throw new common_1.ForbiddenException('You must receive an order from this shop before reviewing it');
            }
            const existingReview = await this.prisma.review.findFirst({
                where: { userId, shopId: dto.shopId }
            });
            if (existingReview) {
                throw new common_1.BadRequestException('You have already reviewed this shop');
            }
        }
        if (dto.productId) {
            const product = await this.prisma.product.findUnique({ where: { id: dto.productId } });
            if (!product)
                throw new common_1.NotFoundException('Product not found');
            const hasOrdered = await this.prisma.orderItem.findFirst({
                where: {
                    productVariant: { productId: dto.productId },
                    order: { customerId: userId, status: client_1.OrderStatus.DELIVERED },
                },
            });
            if (!hasOrdered) {
                throw new common_1.ForbiddenException('You must purchase this product before reviewing it');
            }
            const existingReview = await this.prisma.review.findFirst({
                where: { userId, productId: dto.productId }
            });
            if (existingReview) {
                throw new common_1.BadRequestException('You have already reviewed this product');
            }
        }
        return this.prisma.review.create({
            data: {
                userId,
                shopId: dto.shopId,
                productId: dto.productId,
                rating: dto.rating,
                comment: dto.comment,
            },
        });
    }
    async getShopReviews(shopId) {
        const reviews = await this.prisma.review.findMany({
            where: { shopId },
            include: { user: { select: { id: true, firstName: true, lastName: true } } },
            orderBy: { createdAt: 'desc' },
        });
        const averageRating = reviews.length > 0
            ? reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length
            : 0;
        return { averageRating, totalReviews: reviews.length, reviews };
    }
    async getProductReviews(productId) {
        const reviews = await this.prisma.review.findMany({
            where: { productId },
            include: { user: { select: { id: true, firstName: true, lastName: true } } },
            orderBy: { createdAt: 'desc' },
        });
        const averageRating = reviews.length > 0
            ? reviews.reduce((acc, curr) => acc + curr.rating, 0) / reviews.length
            : 0;
        return { averageRating, totalReviews: reviews.length, reviews };
    }
};
exports.ReviewsService = ReviewsService;
exports.ReviewsService = ReviewsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], ReviewsService);
//# sourceMappingURL=reviews.service.js.map