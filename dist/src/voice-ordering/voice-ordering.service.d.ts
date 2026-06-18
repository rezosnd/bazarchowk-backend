import { PrismaService } from '../prisma/prisma.service';
import { CartService } from '../cart/cart.service';
import { OrdersService } from '../orders/orders.service';
import { AppointmentsService } from '../appointments/appointments.service';
import { HttpService } from '@nestjs/axios';
export declare class VoiceOrderingService {
    private readonly prisma;
    private readonly cartService;
    private readonly ordersService;
    private readonly appointmentsService;
    private readonly httpService;
    private readonly logger;
    constructor(prisma: PrismaService, cartService: CartService, ordersService: OrdersService, appointmentsService: AppointmentsService, httpService: HttpService);
    processConversationalVoiceOrder(userId: string, transcript: string, sessionId: string, language?: string, audioUrl?: string): Promise<{
        message: string;
        aiVoiceReply: string;
        action: string;
        logId: string;
        shopSelected?: undefined;
        orderDetails?: undefined;
        cartResults?: undefined;
        orderPlaced?: undefined;
    } | {
        message: string;
        aiVoiceReply: string;
        action: string;
        shopSelected: string;
        logId: string;
        orderDetails?: undefined;
        cartResults?: undefined;
        orderPlaced?: undefined;
    } | {
        message: string;
        aiVoiceReply: string;
        action: string;
        shopSelected: string;
        orderDetails: {
            slotAvailability: {
                booked: number;
                capacity: number;
                spotsLeft: number;
                isFull: boolean;
            };
            serviceOffering: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                description: string | null;
                isActive: boolean;
                shopId: string;
                price: number;
                durationMin: number;
            };
            provider: {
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
            } & {
                id: string;
                userId: string | null;
                createdAt: Date;
                updatedAt: Date;
                name: string;
                isActive: boolean;
                shopId: string;
                specialty: string | null;
            };
            timeSlot: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                providerId: string;
                startTime: Date;
                endTime: Date;
                maxCapacity: number;
                currentBookings: number;
                isBooked: boolean;
            };
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: import("@prisma/client").$Enums.AppointmentStatus;
            notes: string | null;
            customerId: string;
            serviceOfferingId: string;
            providerId: string;
            timeSlotId: string;
        } | null;
        logId: string;
        cartResults?: undefined;
        orderPlaced?: undefined;
    } | {
        message: string;
        aiVoiceReply: any;
        action: any;
        shopSelected: any;
        cartResults: {
            productName: string;
            added: boolean;
            price: number;
        }[];
        orderPlaced: boolean;
        orderDetails: ({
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
        }) | null;
        logId: string;
    }>;
}
