import { PrismaService } from '../prisma/prisma.service';
import { RecordLoginDto, RecordSearchDto, RecordActivityDto } from './dto/activity.dto';
export declare class ActivityService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    recordLogin(userId: string, dto: RecordLoginDto): Promise<{
        id: string;
        userId: string;
        deviceOs: string | null;
        ipAddress: string | null;
        userAgent: string | null;
        loginTime: Date;
    }>;
    recordSearch(userId: string | null, dto: RecordSearchDto): Promise<{
        query: string;
        id: string;
        userId: string | null;
        filters: string | null;
        results: number;
        searchedAt: Date;
    }>;
    recordUserActivity(userId: string, dto: RecordActivityDto): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        actionType: string;
        entityId: string | null;
        metadata: string | null;
    }>;
    getLoginHistory(userId: string, limit?: number): Promise<{
        id: string;
        userId: string;
        deviceOs: string | null;
        ipAddress: string | null;
        userAgent: string | null;
        loginTime: Date;
    }[]>;
    getUserActivity(userId: string, limit?: number): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        actionType: string;
        entityId: string | null;
        metadata: string | null;
    }[]>;
    getTopSearches(limit?: number): Promise<{
        query: string;
        count: number;
    }[]>;
}
