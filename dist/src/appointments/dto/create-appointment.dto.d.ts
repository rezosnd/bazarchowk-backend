export declare class CreateAppointmentDto {
    serviceOfferingId: string;
    providerId: string;
    timeSlotId: string;
    notes?: string;
}
export declare class CreateTimeSlotDto {
    startTime: string;
    endTime: string;
    maxCapacity: number;
}
export declare class UpdateSlotCapacityDto {
    maxCapacity: number;
}
