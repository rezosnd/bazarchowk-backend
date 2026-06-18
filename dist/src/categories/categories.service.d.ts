import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { CreateSubCategoryDto } from './dto/create-sub-category.dto';
import { UpdateSubCategoryDto } from './dto/update-sub-category.dto';
export declare class CategoriesService {
    private readonly prisma;
    private readonly notificationsService;
    constructor(prisma: PrismaService, notificationsService: NotificationsService);
    createCategory(createCategoryDto: CreateCategoryDto, adminId?: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        isActive: boolean;
        iconUrl: string | null;
        imageUrl: string | null;
    }>;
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
    findCategory(id: string): Promise<{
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
    updateCategory(id: string, updateCategoryDto: UpdateCategoryDto, adminId?: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        isActive: boolean;
        iconUrl: string | null;
        imageUrl: string | null;
    }>;
    removeCategory(id: string, adminId?: string): Promise<{
        message: string;
    }>;
    createSubCategory(createSubCategoryDto: CreateSubCategoryDto, adminId?: string): Promise<{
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
    findAllSubCategories(categoryId: string): import("@prisma/client").Prisma.PrismaPromise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        isActive: boolean;
        iconUrl: string | null;
        imageUrl: string | null;
        categoryId: string;
    }[]>;
    findSubCategory(id: string): Promise<{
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
    updateSubCategory(id: string, updateSubCategoryDto: UpdateSubCategoryDto, adminId?: string): Promise<{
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
    removeSubCategory(id: string, adminId?: string): Promise<{
        message: string;
    }>;
}
