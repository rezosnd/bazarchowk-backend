import { ShopsService } from './shops.service';
import { CreateShopDto } from './dto/create-shop.dto';
import { UpdateShopDto } from './dto/update-shop.dto';
import { CreateShopTimingDto, BulkUpdateTimingsDto, CreateShopHolidayDto } from './dto/create-shop-timing.dto';
import { CreateShopDocumentDto } from './dto/create-shop-document.dto';
export declare class ShopsController {
    private readonly shopsService;
    constructor(shopsService: ShopsService);
    create(dto: CreateShopDto, user: any): Promise<{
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
    update(id: string, dto: UpdateShopDto, user: any): Promise<{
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
    verifyShop(id: string, isVerified: boolean, user: any): Promise<{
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
    getTimings(id: string): Promise<{
        dayName: string;
        status: string;
        id: string;
        dayOfWeek: number;
        openTime: string;
        closeTime: string;
        isClosed: boolean;
        shopId: string;
    }[]>;
    upsertTiming(id: string, dto: CreateShopTimingDto, user: any): Promise<{
        id: string;
        dayOfWeek: number;
        openTime: string;
        closeTime: string;
        isClosed: boolean;
        shopId: string;
    }>;
    bulkUpsertTimings(id: string, dto: BulkUpdateTimingsDto, user: any): Promise<{
        id: string;
        dayOfWeek: number;
        openTime: string;
        closeTime: string;
        isClosed: boolean;
        shopId: string;
    }[]>;
    getHolidays(id: string): Promise<{
        id: string;
        createdAt: Date;
        date: Date;
        reason: string | null;
        shopId: string;
    }[]>;
    addHoliday(id: string, dto: CreateShopHolidayDto, user: any): Promise<{
        id: string;
        createdAt: Date;
        date: Date;
        reason: string | null;
        shopId: string;
    }>;
    removeHoliday(shopId: string, holidayId: string, user: any): Promise<{
        id: string;
        createdAt: Date;
        date: Date;
        reason: string | null;
        shopId: string;
    }>;
    addDocument(id: string, docDto: CreateShopDocumentDto, user: any): Promise<{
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
}
