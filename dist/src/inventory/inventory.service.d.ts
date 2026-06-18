import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { UpdateStockDto } from './dto/update-stock.dto';
import { SetStockDto } from './dto/set-stock.dto';
export declare class InventoryService {
    private readonly prisma;
    private readonly notifications;
    constructor(prisma: PrismaService, notifications: NotificationsService);
    initializeInventory(productVariantId: string, shopId: string, initialQuantity?: number, threshold?: number): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        shopId: string;
        quantity: number;
        productVariantId: string;
        lowStockThreshold: number;
    }>;
    getInventory(inventoryId: string, ownerId: string): Promise<{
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
        logs: {
            id: string;
            userId: string;
            createdAt: Date;
            type: string;
            reason: string | null;
            referenceId: string | null;
            quantity: number;
            inventoryId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        shopId: string;
        quantity: number;
        productVariantId: string;
        lowStockThreshold: number;
    }>;
    updateStock(inventoryId: string, ownerId: string, updateDto: UpdateStockDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        shopId: string;
        quantity: number;
        productVariantId: string;
        lowStockThreshold: number;
    }>;
    setStock(inventoryId: string, ownerId: string, setDto: SetStockDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        shopId: string;
        quantity: number;
        productVariantId: string;
        lowStockThreshold: number;
    }>;
    private checkLowStockAlert;
}
