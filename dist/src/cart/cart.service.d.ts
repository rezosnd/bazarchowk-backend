import { PrismaService } from '../prisma/prisma.service';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
export declare class CartService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getCart(userId: string): Promise<{
        items: ({
            productVariant: {
                product: {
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
                };
            } & {
                id: string;
                name: string;
                isActive: boolean;
                sku: string;
                price: number;
                stock: number;
                productId: string;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            quantity: number;
            productVariantId: string;
            cartId: string;
        })[];
    } & {
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
    }>;
    addToCart(userId: string, dto: AddToCartDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        quantity: number;
        productVariantId: string;
        cartId: string;
    }>;
    updateQuantity(userId: string, itemId: string, dto: UpdateCartItemDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        quantity: number;
        productVariantId: string;
        cartId: string;
    }>;
    removeItem(userId: string, itemId: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        quantity: number;
        productVariantId: string;
        cartId: string;
    }>;
    clearCart(userId: string): Promise<import("@prisma/client").Prisma.BatchPayload>;
}
