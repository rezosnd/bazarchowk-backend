"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoriesService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
let CategoriesService = class CategoriesService {
    prisma;
    notificationsService;
    constructor(prisma, notificationsService) {
        this.prisma = prisma;
        this.notificationsService = notificationsService;
    }
    async createCategory(createCategoryDto, adminId) {
        const existing = await this.prisma.category.findUnique({
            where: { name: createCategoryDto.name },
        });
        if (existing) {
            throw new common_1.ConflictException('Category with this name already exists');
        }
        const category = await this.prisma.category.create({ data: createCategoryDto });
        if (adminId) {
            await this.notificationsService.sendInAppNotification(adminId, 'Category Created', `Category "\${category.name}" was added.`, 'SYSTEM');
        }
        return category;
    }
    findAllCategories() {
        return this.prisma.category.findMany({
            include: { subCategories: true },
            orderBy: { name: 'asc' },
        });
    }
    async findCategory(id) {
        const category = await this.prisma.category.findUnique({
            where: { id },
            include: { subCategories: true },
        });
        if (!category)
            throw new common_1.NotFoundException('Category not found');
        return category;
    }
    async updateCategory(id, updateCategoryDto, adminId) {
        await this.findCategory(id);
        if (updateCategoryDto.name) {
            const existing = await this.prisma.category.findUnique({
                where: { name: updateCategoryDto.name },
            });
            if (existing && existing.id !== id) {
                throw new common_1.ConflictException('Category with this name already exists');
            }
        }
        const updated = await this.prisma.category.update({
            where: { id },
            data: updateCategoryDto,
        });
        if (adminId) {
            await this.notificationsService.sendInAppNotification(adminId, 'Category Updated', `Category "\${updated.name}" was modified.`, 'SYSTEM');
        }
        return updated;
    }
    async removeCategory(id, adminId) {
        const category = await this.findCategory(id);
        await this.prisma.category.delete({ where: { id } });
        if (adminId) {
            await this.notificationsService.sendInAppNotification(adminId, 'Category Deleted', `Category "\${category.name}" was removed.`, 'SYSTEM');
        }
        return { message: 'Category deleted successfully' };
    }
    async createSubCategory(createSubCategoryDto, adminId) {
        await this.findCategory(createSubCategoryDto.categoryId);
        const existing = await this.prisma.subCategory.findUnique({
            where: {
                categoryId_name: {
                    categoryId: createSubCategoryDto.categoryId,
                    name: createSubCategoryDto.name,
                },
            },
        });
        if (existing) {
            throw new common_1.ConflictException('Subcategory with this name already exists in this category');
        }
        const subCategory = await this.prisma.subCategory.create({ data: createSubCategoryDto });
        if (adminId) {
            await this.notificationsService.sendInAppNotification(adminId, 'SubCategory Created', `SubCategory "\${subCategory.name}" was added.`, 'SYSTEM');
        }
        return subCategory;
    }
    findAllSubCategories(categoryId) {
        return this.prisma.subCategory.findMany({
            where: { categoryId },
            orderBy: { name: 'asc' },
        });
    }
    async findSubCategory(id) {
        const subCategory = await this.prisma.subCategory.findUnique({
            where: { id },
        });
        if (!subCategory)
            throw new common_1.NotFoundException('SubCategory not found');
        return subCategory;
    }
    async updateSubCategory(id, updateSubCategoryDto, adminId) {
        const subCategory = await this.findSubCategory(id);
        if (updateSubCategoryDto.name || updateSubCategoryDto.categoryId) {
            const categoryId = updateSubCategoryDto.categoryId || subCategory.categoryId;
            const name = updateSubCategoryDto.name || subCategory.name;
            const existing = await this.prisma.subCategory.findUnique({
                where: { categoryId_name: { categoryId, name } },
            });
            if (existing && existing.id !== id) {
                throw new common_1.ConflictException('Subcategory with this name already exists in this category');
            }
        }
        const updated = await this.prisma.subCategory.update({
            where: { id },
            data: updateSubCategoryDto,
        });
        if (adminId) {
            await this.notificationsService.sendInAppNotification(adminId, 'SubCategory Updated', `SubCategory "\${updated.name}" was modified.`, 'SYSTEM');
        }
        return updated;
    }
    async removeSubCategory(id, adminId) {
        const subCategory = await this.findSubCategory(id);
        await this.prisma.subCategory.delete({ where: { id } });
        if (adminId) {
            await this.notificationsService.sendInAppNotification(adminId, 'SubCategory Deleted', `SubCategory "\${subCategory.name}" was removed.`, 'SYSTEM');
        }
        return { message: 'SubCategory deleted successfully' };
    }
};
exports.CategoriesService = CategoriesService;
exports.CategoriesService = CategoriesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService])
], CategoriesService);
//# sourceMappingURL=categories.service.js.map