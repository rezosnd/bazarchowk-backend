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
exports.CouponsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
let CouponsService = class CouponsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createCoupon(dto) {
        const existing = await this.prisma.coupon.findUnique({ where: { code: dto.code.toUpperCase() } });
        if (existing)
            throw new common_1.BadRequestException('Coupon code already exists');
        return this.prisma.coupon.create({
            data: {
                code: dto.code.toUpperCase(),
                discountType: dto.discountType,
                discountValue: dto.discountValue,
                maxDiscount: dto.maxDiscount,
                minOrderValue: dto.minOrderValue || 0,
                startDate: new Date(dto.startDate),
                endDate: new Date(dto.endDate),
                usageLimit: dto.usageLimit,
                perUserLimit: dto.perUserLimit || 1,
                isActive: dto.isActive !== undefined ? dto.isActive : true,
                shopId: dto.shopId,
            }
        });
    }
    async getAllCoupons(shopId) {
        const where = shopId ? { shopId } : {};
        return this.prisma.coupon.findMany({ where, orderBy: { createdAt: 'desc' } });
    }
    async applyCoupon(userId, dto) {
        const coupon = await this.prisma.coupon.findUnique({ where: { code: dto.code.toUpperCase() } });
        if (!coupon)
            throw new common_1.NotFoundException('Invalid coupon code');
        if (!coupon.isActive)
            throw new common_1.BadRequestException('Coupon is disabled');
        const now = new Date();
        if (now < coupon.startDate || now > coupon.endDate) {
            throw new common_1.BadRequestException('Coupon is expired or not yet active');
        }
        if (coupon.shopId && dto.shopId && coupon.shopId !== dto.shopId) {
            throw new common_1.BadRequestException('Coupon is not applicable to this shop');
        }
        if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
            throw new common_1.BadRequestException('Coupon usage limit reached');
        }
        if (dto.cartTotal < coupon.minOrderValue) {
            throw new common_1.BadRequestException(`Minimum order value to use this coupon is ${coupon.minOrderValue}`);
        }
        let discountAmount = 0;
        if (coupon.discountType === client_1.DiscountType.FLAT) {
            discountAmount = coupon.discountValue;
        }
        else if (coupon.discountType === client_1.DiscountType.PERCENTAGE) {
            discountAmount = dto.cartTotal * (coupon.discountValue / 100);
            if (coupon.maxDiscount && discountAmount > coupon.maxDiscount) {
                discountAmount = coupon.maxDiscount;
            }
        }
        else if (coupon.discountType === client_1.DiscountType.FREE_DELIVERY) {
            discountAmount = 0;
        }
        return {
            success: true,
            code: coupon.code,
            discountType: coupon.discountType,
            discountAmount: discountAmount,
            finalTotal: dto.cartTotal - discountAmount > 0 ? dto.cartTotal - discountAmount : 0,
            message: 'Coupon applied successfully'
        };
    }
};
exports.CouponsService = CouponsService;
exports.CouponsService = CouponsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CouponsService);
//# sourceMappingURL=coupons.service.js.map