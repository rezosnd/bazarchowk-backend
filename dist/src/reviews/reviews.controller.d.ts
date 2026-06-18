import { ReviewsService } from './reviews.service';
import { CreateReviewDto } from './dto/create-review.dto';
export declare class ReviewsController {
    private readonly reviewsService;
    constructor(reviewsService: ReviewsService);
    createReview(dto: CreateReviewDto, user: any): Promise<{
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
