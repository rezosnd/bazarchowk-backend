export declare class CreateProductDto {
    shopId: string;
    categoryId: string;
    subCategoryId?: string;
    name: string;
    description: string;
    basePrice: number;
    isPublished?: boolean;
    searchTerms?: string;
}
