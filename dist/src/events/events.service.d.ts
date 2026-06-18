import { EventEmitter2 } from '@nestjs/event-emitter';
import { PrismaService } from '../prisma/prisma.service';
export declare class EventsService {
    private eventEmitter;
    private prisma;
    private readonly logger;
    constructor(eventEmitter: EventEmitter2, prisma: PrismaService);
    publish(eventName: string, payload: any, correlationId?: string): Promise<void>;
    publishOrderCreated(payload: any): Promise<void>;
    publishPaymentSuccess(payload: any): Promise<void>;
    publishAppointmentScheduled(payload: any): Promise<void>;
}
