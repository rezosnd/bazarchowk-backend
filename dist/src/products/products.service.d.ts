import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { CreateProductVariantDto } from './dto/create-product-variant.dto';
import { CreateProductImageDto } from './dto/create-product-image.dto';
export declare class ProductsService {
    private readonly prisma;
    private readonly notifications;
    constructor(prisma: PrismaService, notifications: NotificationsService);
    createProduct(ownerId: string, createProductDto: CreateProductDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string;
        categoryId: string;
        shopId: string;
        subCategoryId: string | null;
        basePrice: number;
        isPublished: boolean;
        searchTerms: string | null;
    }>;
    findAll(shopId?: string, query?: string): Promise<({
        variants: {
            id: string;
            name: string;
            isActive: boolean;
            sku: string;
            price: number;
            stock: number;
            productId: string;
        }[];
        images: {
            id: string;
            imageUrl: string;
            isPrimary: boolean;
            productId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string;
        categoryId: string;
        shopId: string;
        subCategoryId: string | null;
        basePrice: number;
        isPublished: boolean;
        searchTerms: string | null;
    })[]>;
    findOne(id: string): Promise<{
        category: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            description: string | null;
            isActive: boolean;
            iconUrl: string | null;
            imageUrl: string | null;
        };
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
        variants: {
            id: string;
            name: string;
            isActive: boolean;
            sku: string;
            price: number;
            stock: number;
            productId: string;
        }[];
        images: {
            id: string;
            imageUrl: string;
            isPrimary: boolean;
            productId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string;
        categoryId: string;
        shopId: string;
        subCategoryId: string | null;
        basePrice: number;
        isPublished: boolean;
        searchTerms: string | null;
    }>;
    updateProduct(id: string, ownerId: string, updateProductDto: UpdateProductDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string;
        categoryId: string;
        shopId: string;
        subCategoryId: string | null;
        basePrice: number;
        isPublished: boolean;
        searchTerms: string | null;
    }>;
    addVariant(productId: string, ownerId: string, variantDto: CreateProductVariantDto): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        sku: string;
        price: number;
        stock: number;
        productId: string;
    }>;
    addImage(productId: string, ownerId: string, imageDto: CreateProductImageDto): Promise<{
        id: string;
        imageUrl: string;
        isPrimary: boolean;
        productId: string;
    }>;
}
