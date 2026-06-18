import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { CreateDistrictAdminDto, CreateMarketAdminDto, AssignTerritoryDto, UpdatePermissionsDto } from './dto/franchise.dto';
export declare class FranchiseService {
    private readonly prisma;
    private readonly notificationsService;
    private readonly logger;
    constructor(prisma: PrismaService, notificationsService: NotificationsService);
    createDistrictAdmin(dto: CreateDistrictAdminDto): Promise<{
        user: {
            email: string | null;
            firstName: string | null;
            phone: string | null;
        };
        permissions: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            districtAdminId: string | null;
            canVerifyShops: boolean;
            canManageRiders: boolean;
            canViewRevenue: boolean;
            canSettlePayments: boolean;
            canManageAds: boolean;
            canBanUsers: boolean;
            canViewFraudLogs: boolean;
            marketAdminId: string | null;
        }[];
    } & {
        state: string;
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        isActive: boolean;
        districtName: string;
        revenueVisibility: boolean;
    }>;
    getAllDistrictAdmins(): Promise<({
        user: {
            email: string | null;
            firstName: string | null;
            lastName: string | null;
            phone: string | null;
            avatarUrl: string | null;
        };
        permissions: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            districtAdminId: string | null;
            canVerifyShops: boolean;
            canManageRiders: boolean;
            canViewRevenue: boolean;
            canSettlePayments: boolean;
            canManageAds: boolean;
            canBanUsers: boolean;
            canViewFraudLogs: boolean;
            marketAdminId: string | null;
        }[];
        _count: {
            marketAdmins: number;
        };
    } & {
        state: string;
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        isActive: boolean;
        districtName: string;
        revenueVisibility: boolean;
    })[]>;
    toggleDistrictAdmin(id: string, isActive: boolean): Promise<{
        state: string;
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        isActive: boolean;
        districtName: string;
        revenueVisibility: boolean;
    }>;
    createMarketAdmin(dto: CreateMarketAdminDto): Promise<{
        user: {
            email: string | null;
            firstName: string | null;
            phone: string | null;
        };
        permissions: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            districtAdminId: string | null;
            canVerifyShops: boolean;
            canManageRiders: boolean;
            canViewRevenue: boolean;
            canSettlePayments: boolean;
            canManageAds: boolean;
            canBanUsers: boolean;
            canViewFraudLogs: boolean;
            marketAdminId: string | null;
        }[];
    } & {
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        isActive: boolean;
        marketName: string;
        coverageArea: string;
        districtAdminId: string | null;
    }>;
    getAllMarketAdmins(districtAdminId?: string): Promise<({
        user: {
            email: string | null;
            firstName: string | null;
            lastName: string | null;
            phone: string | null;
        };
        districtAdmin: {
            state: string;
            districtName: string;
        } | null;
        permissions: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            districtAdminId: string | null;
            canVerifyShops: boolean;
            canManageRiders: boolean;
            canViewRevenue: boolean;
            canSettlePayments: boolean;
            canManageAds: boolean;
            canBanUsers: boolean;
            canViewFraudLogs: boolean;
            marketAdminId: string | null;
        }[];
        _count: {
            assignedMarkets: number;
        };
    } & {
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        isActive: boolean;
        marketName: string;
        coverageArea: string;
        districtAdminId: string | null;
    })[]>;
    assignTerritory(marketAdminId: string, dto: AssignTerritoryDto): Promise<{
        id: string;
        isActive: boolean;
        radiusKm: number | null;
        citySlug: string;
        marketArea: string;
        centerLat: number | null;
        centerLon: number | null;
        marketAdminId: string;
        assignedAt: Date;
    }>;
    getMarketAdminTerritories(marketAdminId: string): Promise<{
        id: string;
        isActive: boolean;
        radiusKm: number | null;
        citySlug: string;
        marketArea: string;
        centerLat: number | null;
        centerLon: number | null;
        marketAdminId: string;
        assignedAt: Date;
    }[]>;
    getAssignedShops(marketAdminId: string, page: number, limit: number): Promise<{
        data: ({
            owner: {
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
    getAssignedRiders(marketAdminId: string, page: number, limit: number): Promise<{
        data: ({
            user: {
                firstName: string | null;
                phone: string | null;
                addresses: {
                    state: string;
                    city: string;
                    id: string;
                    userId: string;
                    createdAt: Date;
                    updatedAt: Date;
                    title: string;
                    addressLine1: string;
                    addressLine2: string | null;
                    landmark: string | null;
                    pincode: string;
                    latitude: number;
                    longitude: number;
                    isDefault: boolean;
                }[];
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
    updateDistrictAdminPermissions(districtAdminId: string, dto: UpdatePermissionsDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        districtAdminId: string | null;
        canVerifyShops: boolean;
        canManageRiders: boolean;
        canViewRevenue: boolean;
        canSettlePayments: boolean;
        canManageAds: boolean;
        canBanUsers: boolean;
        canViewFraudLogs: boolean;
        marketAdminId: string | null;
    }>;
    updateMarketAdminPermissions(marketAdminId: string, dto: UpdatePermissionsDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        districtAdminId: string | null;
        canVerifyShops: boolean;
        canManageRiders: boolean;
        canViewRevenue: boolean;
        canSettlePayments: boolean;
        canManageAds: boolean;
        canBanUsers: boolean;
        canViewFraudLogs: boolean;
        marketAdminId: string | null;
    }>;
    getDistrictAdminPerformance(districtAdminId: string, startDate: Date, endDate: Date): Promise<{
        districtAdmin: {
            id: string;
            name: string;
        };
        territory: {
            citySlugs: string[];
            marketAdminCount: number;
        };
        performance: {
            revenue: number;
            totalOrders: number;
            activeShops: number;
            verifiedCashDeposits: number;
            verifiedCashAmount: number;
        };
    }>;
}
