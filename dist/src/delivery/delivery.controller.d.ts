import { DeliveryService } from './delivery.service';
import { DeliveryStatus } from '@prisma/client';
export declare class DeliveryController {
    private readonly deliveryService;
    constructor(deliveryService: DeliveryService);
    getAvailableDeliveries(): Promise<({
        order: {
            shop: {
                address: string;
                state: string;
                city: string;
                id: string;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                description: string | null;
                isActive: boolean;
                latitude: number;
                longitude: number;
                logoUrl: string | null;
                bannerUrl: string | null;
                deliveryRadius: number;
                isVerified: boolean;
                ownerId: string;
            };
            deliveryAddress: {
                state: string;
                city: string;
                id: string;
                userId: string;
                createdAt: Date;
                updatedAt: Date;
                title: string;
                addressLine1: string;
                addressLine2: string | null;
                landmark: string | null;
                pincode: string;
                latitude: number;
                longitude: number;
                isDefault: boolean;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: import("@prisma/client").$Enums.OrderStatus;
            shopId: string;
            paymentMethod: import("@prisma/client").$Enums.PaymentMethod;
            deliveryAddressId: string;
            paymentStatus: import("@prisma/client").$Enums.PaymentStatus;
            riderId: string | null;
            orderNumber: string;
            subtotal: number;
            taxAmount: number;
            deliveryFee: number;
            discount: number;
            platformFee: number;
            totalAmount: number;
            customerId: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("@prisma/client").$Enums.DeliveryStatus;
        orderId: string;
        deliveryPartnerId: string | null;
        etaMins: number | null;
        distanceKm: number | null;
        proofOfDeliveryImageUrl: string | null;
        deliveryNotes: string | null;
    })[]>;
    assignDelivery(id: string, partnerId: string): Promise<{
        order: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: import("@prisma/client").$Enums.OrderStatus;
            shopId: string;
            paymentMethod: import("@prisma/client").$Enums.PaymentMethod;
            deliveryAddressId: string;
            paymentStatus: import("@prisma/client").$Enums.PaymentStatus;
            riderId: string | null;
            orderNumber: string;
            subtotal: number;
            taxAmount: number;
            deliveryFee: number;
            discount: number;
            platformFee: number;
            totalAmount: number;
            customerId: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("@prisma/client").$Enums.DeliveryStatus;
        orderId: string;
        deliveryPartnerId: string | null;
        etaMins: number | null;
        distanceKm: number | null;
        proofOfDeliveryImageUrl: string | null;
        deliveryNotes: string | null;
    }>;
    updateStatus(id: string, status: DeliveryStatus, proofImageUrl: string, user: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("@prisma/client").$Enums.DeliveryStatus;
        orderId: string;
        deliveryPartnerId: string | null;
        etaMins: number | null;
        distanceKm: number | null;
        proofOfDeliveryImageUrl: string | null;
        deliveryNotes: string | null;
    }>;
}
