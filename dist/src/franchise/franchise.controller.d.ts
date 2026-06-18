import { FranchiseService } from './franchise.service';
import { CreateDistrictAdminDto, CreateMarketAdminDto, AssignTerritoryDto, UpdatePermissionsDto } from './dto/franchise.dto';
export declare class FranchiseController {
    private readonly franchiseService;
    constructor(franchiseService: FranchiseService);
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
    toggleDistrictAdmin(id: string, body: {
        isActive: boolean;
    }): Promise<{
        state: string;
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        isActive: boolean;
        districtName: string;
        revenueVisibility: boolean;
    }>;
    updateDistrictPermissions(id: string, dto: UpdatePermissionsDto): Promise<{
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
    getDistrictPerformance(id: string, startDate: string, endDate: string): Promise<{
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
    updateMarketPermissions(id: string, dto: UpdatePermissionsDto): Promise<{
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
    assignTerritory(id: string, dto: AssignTerritoryDto): Promise<{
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
    getTerritories(id: string): Promise<{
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
    getAssignedShops(id: string, page?: number, limit?: number): Promise<{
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
    getAssignedRiders(id: string, page?: number, limit?: number): Promise<{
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
}
