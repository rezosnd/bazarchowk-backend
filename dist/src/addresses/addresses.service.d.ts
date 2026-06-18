import { HttpService } from '@nestjs/axios';
import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';
export declare class AddressesService {
    private prisma;
    private notifications;
    private httpService;
    private readonly logger;
    constructor(prisma: PrismaService, notifications: NotificationsService, httpService: HttpService);
    create(userId: string, createAddressDto: CreateAddressDto): Promise<{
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
    }>;
    findAll(userId: string): import("@prisma/client").Prisma.PrismaPromise<{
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
    }[]>;
    findOne(id: string, userId: string): Promise<{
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
    }>;
    update(id: string, userId: string, updateAddressDto: UpdateAddressDto): Promise<{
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
    }>;
    remove(id: string, userId: string): Promise<{
        message: string;
    }>;
    setDefault(id: string, userId: string): Promise<{
        message: string;
    }>;
    findAddressesWithinRadius(userId: string, targetLat: number, targetLng: number, radiusMeters: number): Promise<unknown>;
}
