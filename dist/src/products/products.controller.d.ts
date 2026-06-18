import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { CreateProductVariantDto } from './dto/create-product-variant.dto';
import { CreateProductImageDto } from './dto/create-product-image.dto';
export declare class ProductsController {
    private readonly productsService;
    constructor(productsService: ProductsService);
    create(createProductDto: CreateProductDto, user: any): Promise<{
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
    update(id: string, updateProductDto: UpdateProductDto, user: any): Promise<{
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
    addVariant(id: string, variantDto: CreateProductVariantDto, user: any): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        sku: string;
        price: number;
        stock: number;
        productId: string;
    }>;
    addImage(id: string, imageDto: CreateProductImageDto, user: any): Promise<{
        id: string;
        imageUrl: string;
        isPrimary: boolean;
        productId: string;
    }>;
}
