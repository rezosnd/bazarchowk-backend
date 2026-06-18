import { PrismaService } from '../prisma/prisma.service';
import { CreateReviewDto } from './dto/create-review.dto';
export declare class ReviewsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    createReview(userId: string, dto: CreateReviewDto): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        shopId: string | null;
        productId: string | null;
        rating: number;
        comment: string | null;
    }>;
    getShopReviews(shopId: string): Promise<{
        averageRating: number;
        totalReviews: number;
        reviews: ({
            user: {
                id: string;
                firstName: string | null;
                lastName: string | null;
            };
        } & {
            id: string;
            userId: string;
            createdAt: Date;
            updatedAt: Date;
            shopId: string | null;
            productId: string | null;
            rating: number;
            comment: string | null;
        })[];
    }>;
    getProductReviews(productId: string): Promise<{
        averageRating: number;
        totalReviews: number;
        reviews: ({
            user: {
                id: string;
                firstName: string | null;
                lastName: string | null;
            };
        } & {
            id: string;
            userId: string;
            createdAt: Date;
            updatedAt: Date;
            shopId: string | null;
            productId: string | null;
            rating: number;
            comment: string | null;
        })[];
    }>;
}
