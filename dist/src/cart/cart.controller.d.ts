import { CartService } from './cart.service';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateCartItemDto } from './dto/update-cart-item.dto';
export declare class CartController {
    private readonly cartService;
    constructor(cartService: CartService);
    getCart(user: any): Promise<{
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
    addToCart(dto: AddToCartDto, user: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        quantity: number;
        productVariantId: string;
        cartId: string;
    }>;
    updateQuantity(itemId: string, dto: UpdateCartItemDto, user: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        quantity: number;
        productVariantId: string;
        cartId: string;
    }>;
    removeItem(itemId: string, user: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        quantity: number;
        productVariantId: string;
        cartId: string;
    }>;
    clearCart(user: any): Promise<import("@prisma/client").Prisma.BatchPayload>;
}
