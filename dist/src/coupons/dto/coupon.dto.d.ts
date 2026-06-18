import { DiscountType } from '@prisma/client';
export declare class CreateCouponDto {
    code: string;
    discountType: DiscountType;
    discountValue: number;
    maxDiscount?: number;
    minOrderValue?: number;
    startDate: string;
    endDate: string;
    usageLimit?: number;
    perUserLimit?: number;
    isActive?: boolean;
    shopId?: string;
}
export declare class ApplyCouponDto {
    code: string;
    cartTotal: number;
    shopId?: string;
}
