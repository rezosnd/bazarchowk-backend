import { VoiceOrderingService } from './voice-ordering.service';
import { ProcessVoiceOrderDto } from './dto/voice-ordering.dto';
export declare class VoiceOrderingController {
    private readonly voiceService;
    constructor(voiceService: VoiceOrderingService);
    processVoiceOrder(dto: ProcessVoiceOrderDto, user: any): Promise<{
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
