import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { CreateSubCategoryDto } from './dto/create-sub-category.dto';
import { UpdateSubCategoryDto } from './dto/update-sub-category.dto';
export declare class CategoriesController {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
    findAllCategories(): import("@prisma/client").Prisma.PrismaPromise<({
        subCategories: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            description: string | null;
            isActive: boolean;
            iconUrl: string | null;
            imageUrl: string | null;
            categoryId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        isActive: boolean;
        iconUrl: string | null;
        imageUrl: string | null;
    })[]>;
    findAllCategory(id: string): Promise<{
        subCategories: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            description: string | null;
            isActive: boolean;
            iconUrl: string | null;
            imageUrl: string | null;
            categoryId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        isActive: boolean;
        iconUrl: string | null;
        imageUrl: string | null;
    }>;
    createCategory(createCategoryDto: CreateCategoryDto, user: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        isActive: boolean;
        iconUrl: string | null;
        imageUrl: string | null;
    }>;
    updateCategory(id: string, updateCategoryDto: UpdateCategoryDto, user: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        isActive: boolean;
        iconUrl: string | null;
        imageUrl: string | null;
    }>;
    removeCategory(id: string, user: any): Promise<{
        message: string;
    }>;
    createSubCategory(createSubCategoryDto: CreateSubCategoryDto, user: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        isActive: boolean;
        iconUrl: string | null;
        imageUrl: string | null;
        categoryId: string;
    }>;
    updateSubCategory(id: string, updateSubCategoryDto: UpdateSubCategoryDto, user: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        isActive: boolean;
        iconUrl: string | null;
        imageUrl: string | null;
        categoryId: string;
    }>;
    removeSubCategory(id: string, user: any): Promise<{
        message: string;
    }>;
}
