import { PrismaService } from '../prisma/prisma.service';
import { CreateAppointmentDto, CreateTimeSlotDto, UpdateSlotCapacityDto } from './dto/create-appointment.dto';
import { NotificationsService } from '../notifications/notifications.service';
import { ShopsService } from '../shops/shops.service';
export declare class AppointmentsService {
    private readonly prisma;
    private readonly notifications;
    private readonly shopsService;
    private readonly logger;
    constructor(prisma: PrismaService, notifications: NotificationsService, shopsService: ShopsService);
    createTimeSlot(providerId: string, dto: CreateTimeSlotDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        providerId: string;
        startTime: Date;
        endTime: Date;
        maxCapacity: number;
        currentBookings: number;
        isBooked: boolean;
    }>;
    updateSlotCapacity(slotId: string, providerId: string, dto: UpdateSlotCapacityDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        providerId: string;
        startTime: Date;
        endTime: Date;
        maxCapacity: number;
        currentBookings: number;
        isBooked: boolean;
    }>;
    getProviderSlots(providerId: string): Promise<{
        id: string;
        startTime: Date;
        endTime: Date;
        maxCapacity: number;
        currentBookings: number;
        availableSpots: number;
        isFull: boolean;
    }[]>;
    bookAppointment(customerId: string, dto: CreateAppointmentDto): Promise<{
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
    }>;
    getCustomerAppointments(customerId: string): Promise<({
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
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("@prisma/client").$Enums.AppointmentStatus;
        notes: string | null;
        customerId: string;
        serviceOfferingId: string;
        providerId: string;
        timeSlotId: string;
    })[]>;
    cancelAppointment(appointmentId: string, customerId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import("@prisma/client").$Enums.AppointmentStatus;
        notes: string | null;
        customerId: string;
        serviceOfferingId: string;
        providerId: string;
        timeSlotId: string;
    }>;
}
