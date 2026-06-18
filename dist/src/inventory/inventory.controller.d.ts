import { InventoryService } from './inventory.service';
import { UpdateStockDto } from './dto/update-stock.dto';
import { SetStockDto } from './dto/set-stock.dto';
export declare class InventoryController {
    private readonly inventoryService;
    constructor(inventoryService: InventoryService);
    initializeInventory(productVariantId: string, shopId: string, initialQuantity?: number): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        shopId: string;
        quantity: number;
        productVariantId: string;
        lowStockThreshold: number;
    }>;
    getInventory(id: string, user: any): Promise<{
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
    updateStock(id: string, updateDto: UpdateStockDto, user: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        shopId: string;
        quantity: number;
        productVariantId: string;
        lowStockThreshold: number;
    }>;
    setStock(id: string, setDto: SetStockDto, user: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        shopId: string;
        quantity: number;
        productVariantId: string;
        lowStockThreshold: number;
    }>;
}
