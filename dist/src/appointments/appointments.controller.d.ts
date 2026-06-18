import { AppointmentsService } from './appointments.service';
import { CreateAppointmentDto, CreateTimeSlotDto, UpdateSlotCapacityDto } from './dto/create-appointment.dto';
export declare class AppointmentsController {
    private readonly appointmentsService;
    constructor(appointmentsService: AppointmentsService);
    createSlot(dto: CreateTimeSlotDto, user: any): Promise<{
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
    updateSlotCapacity(slotId: string, dto: UpdateSlotCapacityDto, user: any): Promise<{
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
    create(dto: CreateAppointmentDto, user: any): Promise<{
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
    getMyAppointments(user: any): Promise<({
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
    cancelAppointment(id: string, user: any): Promise<{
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
