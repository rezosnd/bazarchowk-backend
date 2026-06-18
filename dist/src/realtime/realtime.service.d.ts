import { PrismaService } from '../prisma/prisma.service';
export declare class RealtimeService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    saveTrackingPoint(orderId: string, riderId: string, latitude: number, longitude: number, heading?: number, speed?: number): Promise<{
        id: string;
        createdAt: Date;
        latitude: number;
        longitude: number;
        heading: number | null;
        speed: number | null;
        orderId: string;
        riderId: string;
    }>;
}
