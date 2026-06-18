import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { CreateShopDto } from './dto/create-shop.dto';
import { UpdateShopDto } from './dto/update-shop.dto';
import { CreateShopTimingDto, BulkUpdateTimingsDto, CreateShopHolidayDto } from './dto/create-shop-timing.dto';
import { CreateShopDocumentDto } from './dto/create-shop-document.dto';
export declare class ShopsService {
    private readonly prisma;
    private readonly notifications;
    private readonly logger;
    constructor(prisma: PrismaService, notifications: NotificationsService);
    create(ownerId: string, createShopDto: CreateShopDto): Promise<{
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
    }>;
    findAll(): Promise<({
        timings: {
            id: string;
            dayOfWeek: number;
            openTime: string;
            closeTime: string;
            isClosed: boolean;
            shopId: string;
        }[];
    } & {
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
    })[]>;
    findOne(id: string): Promise<{
        status: {
            isOpen: boolean;
            label: string;
            reason: string;
            isHoliday: boolean;
            openTime?: undefined;
            closeTime?: undefined;
        } | {
            isOpen: boolean;
            label: string;
            openTime: any;
            closeTime: any;
            reason: string;
            isHoliday: boolean;
        };
        timings: {
            id: string;
            dayOfWeek: number;
            openTime: string;
            closeTime: string;
            isClosed: boolean;
            shopId: string;
        }[];
        documents: {
            id: string;
            documentType: string;
            documentUrl: string;
            isVerified: boolean;
            shopId: string;
            uploadedAt: Date;
        }[];
        holidays: {
            id: string;
            createdAt: Date;
            date: Date;
            reason: string | null;
            shopId: string;
        }[];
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
    }>;
    private computeShopStatus;
    update(id: string, ownerId: string, updateShopDto: UpdateShopDto, isAdmin?: boolean): Promise<{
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
    }>;
    verifyShop(id: string, adminId: string, isVerified: boolean): Promise<{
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
    }>;
    upsertTiming(shopId: string, ownerId: string, timingDto: CreateShopTimingDto): Promise<{
        id: string;
        dayOfWeek: number;
        openTime: string;
        closeTime: string;
        isClosed: boolean;
        shopId: string;
    }>;
    bulkUpsertTimings(shopId: string, ownerId: string, dto: BulkUpdateTimingsDto): Promise<{
        id: string;
        dayOfWeek: number;
        openTime: string;
        closeTime: string;
        isClosed: boolean;
        shopId: string;
    }[]>;
    getTimings(shopId: string): Promise<{
        dayName: string;
        status: string;
        id: string;
        dayOfWeek: number;
        openTime: string;
        closeTime: string;
        isClosed: boolean;
        shopId: string;
    }[]>;
    addHoliday(shopId: string, ownerId: string, dto: CreateShopHolidayDto): Promise<{
        id: string;
        createdAt: Date;
        date: Date;
        reason: string | null;
        shopId: string;
    }>;
    getHolidays(shopId: string): Promise<{
        id: string;
        createdAt: Date;
        date: Date;
        reason: string | null;
        shopId: string;
    }[]>;
    removeHoliday(shopId: string, ownerId: string, holidayId: string): Promise<{
        id: string;
        createdAt: Date;
        date: Date;
        reason: string | null;
        shopId: string;
    }>;
    addDocument(shopId: string, ownerId: string, docDto: CreateShopDocumentDto): Promise<{
        id: string;
        documentType: string;
        documentUrl: string;
        isVerified: boolean;
        shopId: string;
        uploadedAt: Date;
    }>;
    verifyDocument(documentId: string, isVerified: boolean): Promise<{
        id: string;
        documentType: string;
        documentUrl: string;
        isVerified: boolean;
        shopId: string;
        uploadedAt: Date;
    }>;
    isShopOpenOnDate(shopId: string, date: Date): Promise<{
        isOpen: boolean;
        reason?: string;
    }>;
}
