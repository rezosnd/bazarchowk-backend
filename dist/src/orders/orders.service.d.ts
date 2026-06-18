import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { RealtimeGateway } from '../realtime/realtime.gateway';
export declare class OrdersService {
    private readonly prisma;
    private readonly notifications;
    private readonly realtime;
    constructor(prisma: PrismaService, notifications: NotificationsService, realtime: RealtimeGateway);
    private generateOrderNumber;
    createOrder(customerId: string, createDto: CreateOrderDto): Promise<{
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
        customer: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            email: string | null;
            firstName: string | null;
            lastName: string | null;
            phone: string | null;
            googleId: string | null;
            referralCode: string;
            passwordHash: string | null;
            avatarUrl: string | null;
            isGuest: boolean;
            isActive: boolean;
            languagePref: string;
            kycStatus: string;
            deletedAt: Date | null;
            roleId: string;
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
    }>;
    getCustomerOrders(customerId: string): Promise<({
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
        items: ({
            productVariant: {
                id: string;
                name: string;
                isActive: boolean;
                sku: string;
                price: number;
                stock: number;
                productId: string;
            };
        } & {
            id: string;
            quantity: number;
            productVariantId: string;
            orderId: string;
            priceAtTime: number;
        })[];
        statusHistory: {
            id: string;
            createdAt: Date;
            status: import("@prisma/client").$Enums.OrderStatus;
            notes: string | null;
            orderId: string;
            createdBy: string;
        }[];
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
    })[]>;
    getShopOrders(shopId: string, ownerId: string): Promise<({
        items: ({
            productVariant: {
                id: string;
                name: string;
                isActive: boolean;
                sku: string;
                price: number;
                stock: number;
                productId: string;
            };
        } & {
            id: string;
            quantity: number;
            productVariantId: string;
            orderId: string;
            priceAtTime: number;
        })[];
        customer: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            email: string | null;
            firstName: string | null;
            lastName: string | null;
            phone: string | null;
            googleId: string | null;
            referralCode: string;
            passwordHash: string | null;
            avatarUrl: string | null;
            isGuest: boolean;
            isActive: boolean;
            languagePref: string;
            kycStatus: string;
            deletedAt: Date | null;
            roleId: string;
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
    })[]>;
    updateOrderStatus(orderId: string, userId: string, dto: UpdateOrderStatusDto): Promise<{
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
    }>;
}
