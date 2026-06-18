import { PrismaService } from '../prisma/prisma.service';
import { SearchQueryDto } from './dto/search.dto';
export declare class SearchService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    search(searchQuery: SearchQueryDto): Promise<{
        query: string;
        results: {
            products: any[];
            shops: any[];
            services: any[];
        };
        pagination: {
            limit: number;
            offset: number;
        };
    }>;
}
