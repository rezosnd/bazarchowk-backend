import { SearchService } from './search.service';
import { SearchQueryDto } from './dto/search.dto';
export declare class SearchController {
    private readonly searchService;
    constructor(searchService: SearchService);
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
