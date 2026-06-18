import { SuperAdminService } from './super-admin.service';
import { PaginationQueryDto, ShopFilterDto, FraudFilterDto, RevenueFilterDto, CreateMarketDto, UpdateMarketDto, CreateCityConfigDto } from './dto/super-admin.dto';
export declare class SuperAdminController {
    private readonly superAdminService;
    constructor(superAdminService: SuperAdminService);
    getDashboard(): Promise<{
        users: {
            total: number;
        };
        shops: {
            total: number;
            pendingVerification: number;
        };
        orders: {
            total: number;
        };
        revenue: {
            total: number;
        };
        ads: {
            pendingApproval: number;
        };
        delivery: {
            onlinePartners: number;
        };
        support: {
            openTickets: number;
        };
        recentFraudAlerts: {
            id: string;
            userId: string | null;
            createdAt: Date;
            description: string;
            deviceInfo: string | null;
            ipAddress: string | null;
            fraudType: string;
            riskScore: number;
            isResolved: boolean;
        }[];
    }>;
    getUsers(query: PaginationQueryDto): Promise<{
        data: ({
            role: {
                id: string;
                name: string;
            };
            _count: {
                shops: number;
                customerOrders: number;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            email: string | null;
            firstName: string | null;
            lastName: string | null;
            phone: string | null;
            googleId: string | null;
            referralCode: string;
            passwordHash: string | null;
            avatarUrl: string | null;
            isGuest: boolean;
            isActive: boolean;
            languagePref: string;
            kycStatus: string;
            deletedAt: Date | null;
            roleId: string;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    banUser(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string | null;
        firstName: string | null;
        lastName: string | null;
        phone: string | null;
        googleId: string | null;
        referralCode: string;
        passwordHash: string | null;
        avatarUrl: string | null;
        isGuest: boolean;
        isActive: boolean;
        languagePref: string;
        kycStatus: string;
        deletedAt: Date | null;
        roleId: string;
    }>;
    unbanUser(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string | null;
        firstName: string | null;
        lastName: string | null;
        phone: string | null;
        googleId: string | null;
        referralCode: string;
        passwordHash: string | null;
        avatarUrl: string | null;
        isGuest: boolean;
        isActive: boolean;
        languagePref: string;
        kycStatus: string;
        deletedAt: Date | null;
        roleId: string;
    }>;
    getShops(query: ShopFilterDto): Promise<{
        data: ({
            _count: {
                orders: number;
                products: number;
            };
            owner: {
                id: string;
                email: string | null;
                firstName: string | null;
                phone: string | null;
            };
        } & {
            address: string;
            state: string;
            city: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            description: string | null;
            isActive: boolean;
            latitude: number;
            longitude: number;
            logoUrl: string | null;
            bannerUrl: string | null;
            deliveryRadius: number;
            isVerified: boolean;
            ownerId: string;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    verifyShop(id: string): Promise<{
        address: string;
        state: string;
        city: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        isActive: boolean;
        latitude: number;
        longitude: number;
        logoUrl: string | null;
        bannerUrl: string | null;
        deliveryRadius: number;
        isVerified: boolean;
        ownerId: string;
    }>;
    suspendShop(id: string): Promise<{
        address: string;
        state: string;
        city: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        description: string | null;
        isActive: boolean;
        latitude: number;
        longitude: number;
        logoUrl: string | null;
        bannerUrl: string | null;
        deliveryRadius: number;
        isVerified: boolean;
        ownerId: string;
    }>;
    getRevenue(query: RevenueFilterDto): Promise<{
        dailyRevenue: (import("@prisma/client").Prisma.PickEnumerable<import("@prisma/client").Prisma.OrderGroupByOutputType, "createdAt"[]> & {
            _count: {
                id: number;
            };
            _sum: {
                totalAmount: number | null;
            };
        })[];
        topShops: (import("@prisma/client").Prisma.PickEnumerable<import("@prisma/client").Prisma.OrderGroupByOutputType, "shopId"[]> & {
            _count: {
                id: number;
            };
            _sum: {
                totalAmount: number | null;
            };
        })[];
    }>;
    getPendingAds(): Promise<({
        shop: {
            city: string;
            id: string;
            name: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string | null;
        type: import("@prisma/client").$Enums.AdType;
        status: import("@prisma/client").$Enums.AdStatus;
        imageUrl: string | null;
        shopId: string;
        productId: string | null;
        planId: string;
        targetUrl: string | null;
        startDate: Date | null;
        endDate: Date | null;
        impressions: number;
        clicks: number;
    })[]>;
    approveAd(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string | null;
        type: import("@prisma/client").$Enums.AdType;
        status: import("@prisma/client").$Enums.AdStatus;
        imageUrl: string | null;
        shopId: string;
        productId: string | null;
        planId: string;
        targetUrl: string | null;
        startDate: Date | null;
        endDate: Date | null;
        impressions: number;
        clicks: number;
    }>;
    rejectAd(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string | null;
        type: import("@prisma/client").$Enums.AdType;
        status: import("@prisma/client").$Enums.AdStatus;
        imageUrl: string | null;
        shopId: string;
        productId: string | null;
        planId: string;
        targetUrl: string | null;
        startDate: Date | null;
        endDate: Date | null;
        impressions: number;
        clicks: number;
    }>;
    getDeliveryNetwork(query: PaginationQueryDto): Promise<{
        data: ({
            user: {
                email: string | null;
                firstName: string | null;
                lastName: string | null;
                phone: string | null;
            };
            _count: {
                deliveries: number;
            };
        } & {
            id: string;
            userId: string;
            createdAt: Date;
            updatedAt: Date;
            vehicleType: string;
            vehicleNumber: string | null;
            drivingLicense: string | null;
            isOnline: boolean;
            currentLatitude: number | null;
            currentLongitude: number | null;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    getFraudLogs(query: FraudFilterDto): Promise<{
        data: ({
            user: {
                email: string | null;
                firstName: string | null;
                phone: string | null;
            } | null;
        } & {
            id: string;
            userId: string | null;
            createdAt: Date;
            description: string;
            deviceInfo: string | null;
            ipAddress: string | null;
            fraudType: string;
            riskScore: number;
            isResolved: boolean;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    resolveFraudLog(id: string): Promise<{
        id: string;
        userId: string | null;
        createdAt: Date;
        description: string;
        deviceInfo: string | null;
        ipAddress: string | null;
        fraudType: string;
        riskScore: number;
        isResolved: boolean;
    }>;
    createMarket(dto: CreateMarketDto): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        description: string | null;
        isActive: boolean;
        latitude: number;
        longitude: number;
        villageId: string;
        radiusKm: number;
    }>;
    getMarkets(query: PaginationQueryDto): Promise<{
        data: ({
            village: {
                id: string;
                createdAt: Date;
                name: string;
                isActive: boolean;
                pincode: string;
                latitude: number | null;
                longitude: number | null;
                cityId: string;
            };
        } & {
            id: string;
            createdAt: Date;
            name: string;
            description: string | null;
            isActive: boolean;
            latitude: number;
            longitude: number;
            villageId: string;
            radiusKm: number;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    updateMarket(id: string, dto: UpdateMarketDto): Promise<{
        id: string;
        createdAt: Date;
        name: string;
        description: string | null;
        isActive: boolean;
        latitude: number;
        longitude: number;
        villageId: string;
        radiusKm: number;
    }>;
    createCity(dto: CreateCityConfigDto): Promise<{
        state: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        name: string;
        isActive: boolean;
        latitude: number | null;
        longitude: number | null;
        currency: string;
        radiusKm: number;
        slug: string;
        defaultDeliveryFee: number;
        minOrderAmount: number;
        platformFeePercent: number;
        taxPercent: number;
        languages: string;
        isLaunched: boolean;
        timezone: string;
    }>;
    getCities(query: PaginationQueryDto): Promise<{
        data: {
            state: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            isActive: boolean;
            latitude: number | null;
            longitude: number | null;
            currency: string;
            radiusKm: number;
            slug: string;
            defaultDeliveryFee: number;
            minOrderAmount: number;
            platformFeePercent: number;
            taxPercent: number;
            languages: string;
            isLaunched: boolean;
            timezone: string;
        }[];
        total: number;
        page: number;
        limit: number;
    }>;
    getAdminActions(query: PaginationQueryDto): Promise<{
        data: ({
            admin: {
                email: string | null;
                firstName: string | null;
                lastName: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            ipAddress: string | null;
            reason: string | null;
            actionType: string;
            metadata: import("@prisma/client/runtime/client").JsonValue | null;
            targetId: string;
            targetType: string;
            adminId: string;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    getReports(query: PaginationQueryDto, reportType?: string): Promise<{
        data: ({
            generator: {
                firstName: string | null;
                lastName: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            data: import("@prisma/client/runtime/client").JsonValue;
            title: string;
            startDate: Date;
            endDate: Date;
            reportType: string;
            generatedBy: string;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    getOperationalLogs(query: PaginationQueryDto, severity?: string, moduleName?: string): Promise<{
        data: {
            message: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            isResolved: boolean;
            severity: string;
            module: string;
            context: import("@prisma/client/runtime/client").JsonValue | null;
        }[];
        total: number;
        page: number;
        limit: number;
    }>;
    resolveOperationalLog(id: string): Promise<{
        message: string;
        id: string;
        createdAt: Date;
        updatedAt: Date;
        isResolved: boolean;
        severity: string;
        module: string;
        context: import("@prisma/client/runtime/client").JsonValue | null;
    }>;
    getCashCollections(query: PaginationQueryDto, status?: string): Promise<{
        data: ({
            rider: {
                firstName: string | null;
                lastName: string | null;
                phone: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: string;
            notes: string | null;
            orderId: string;
            riderId: string;
            amountCollected: number;
            riderDepositId: string | null;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
}
