import { ActivityService } from './activity.service';
import { RecordLoginDto, RecordSearchDto, RecordActivityDto } from './dto/activity.dto';
export declare class ActivityController {
    private readonly activityService;
    constructor(activityService: ActivityService);
    recordLogin(req: any, dto: RecordLoginDto): Promise<{
        id: string;
        userId: string;
        deviceOs: string | null;
        ipAddress: string | null;
        userAgent: string | null;
        loginTime: Date;
    }>;
    recordSearch(req: any, dto: RecordSearchDto): Promise<{
        query: string;
        id: string;
        userId: string | null;
        filters: string | null;
        results: number;
        searchedAt: Date;
    }>;
    recordActivity(req: any, dto: RecordActivityDto): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        actionType: string;
        entityId: string | null;
        metadata: string | null;
    }>;
    getMyLogins(req: any, limit?: number): Promise<{
        id: string;
        userId: string;
        deviceOs: string | null;
        ipAddress: string | null;
        userAgent: string | null;
        loginTime: Date;
    }[]>;
    getMyActivity(req: any, limit?: number): Promise<{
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
    getUserEventsAdmin(userId: string, limit?: number): Promise<{
        id: string;
        userId: string;
        createdAt: Date;
        actionType: string;
        entityId: string | null;
        metadata: string | null;
    }[]>;
}
