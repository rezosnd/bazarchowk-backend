import { PrismaService } from '../prisma/prisma.service';
import { CreateCouponDto, ApplyCouponDto } from './dto/coupon.dto';
export declare class CouponsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    createCoupon(dto: CreateCouponDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        isActive: boolean;
        shopId: string | null;
        startDate: Date;
        endDate: Date;
        code: string;
        discountType: import("@prisma/client").$Enums.DiscountType;
        discountValue: number;
        maxDiscount: number | null;
        minOrderValue: number;
        usageLimit: number | null;
        perUserLimit: number;
        usedCount: number;
    }>;
    getAllCoupons(shopId?: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        isActive: boolean;
        shopId: string | null;
        startDate: Date;
        endDate: Date;
        code: string;
        discountType: import("@prisma/client").$Enums.DiscountType;
        discountValue: number;
        maxDiscount: number | null;
        minOrderValue: number;
        usageLimit: number | null;
        perUserLimit: number;
        usedCount: number;
    }[]>;
    applyCoupon(userId: string, dto: ApplyCouponDto): Promise<{
        success: boolean;
        code: string;
        discountType: import("@prisma/client").$Enums.DiscountType;
        discountAmount: number;
        finalTotal: number;
        message: string;
    }>;
}
