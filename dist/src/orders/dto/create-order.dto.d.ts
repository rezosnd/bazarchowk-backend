import { PaymentMethod } from '@prisma/client';
export declare class CreateOrderDto {
    shopId: string;
    paymentMethod: PaymentMethod;
    deliveryAddressId: string;
}
