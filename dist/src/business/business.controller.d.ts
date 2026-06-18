import { BusinessService } from './business.service';
export declare class BusinessController {
    private readonly businessService;
    constructor(businessService: BusinessService);
    registerBusiness(dto: any, user: any): Promise<{
        profile: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            logoUrl: string | null;
            bannerUrl: string | null;
            deliveryRadius: number | null;
            galleryUrls: string[];
            website: string | null;
            socialLinks: import("@prisma/client/runtime/client").JsonValue | null;
            serviceRadius: number | null;
            languagesSupported: string[];
            schoolFeatures: import("@prisma/client/runtime/client").JsonValue | null;
            hospitalFeatures: import("@prisma/client/runtime/client").JsonValue | null;
            coachingFeatures: import("@prisma/client/runtime/client").JsonValue | null;
            providerFeatures: import("@prisma/client/runtime/client").JsonValue | null;
            businessId: string;
        } | null;
        locations: {
            state: string;
            city: string;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            addressLine1: string;
            addressLine2: string | null;
            pincode: string;
            latitude: number;
            longitude: number;
            businessId: string;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string | null;
        phone: string;
        status: import("@prisma/client").$Enums.BusinessStatus;
        ownerId: string;
        marketId: string | null;
        businessName: string;
        businessType: import("@prisma/client").$Enums.BusinessType;
        verificationStatus: string;
        districtId: string | null;
    }>;
    uploadDocument(dto: any, user: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        documentType: string;
        documentUrl: string;
        isVerified: boolean;
        businessId: string;
    }>;
    getMyBusinesses(user: any): Promise<({
        profile: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            description: string | null;
            logoUrl: string | null;
            bannerUrl: string | null;
            deliveryRadius: number | null;
            galleryUrls: string[];
            website: string | null;
            socialLinks: import("@prisma/client/runtime/client").JsonValue | null;
            serviceRadius: number | null;
            languagesSupported: string[];
            schoolFeatures: import("@prisma/client/runtime/client").JsonValue | null;
            hospitalFeatures: import("@prisma/client/runtime/client").JsonValue | null;
            coachingFeatures: import("@prisma/client/runtime/client").JsonValue | null;
            providerFeatures: import("@prisma/client/runtime/client").JsonValue | null;
            businessId: string;
        } | null;
        documents: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            documentType: string;
            documentUrl: string;
            isVerified: boolean;
            businessId: string;
        }[];
        branches: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            name: string;
            email: string | null;
            phone: string | null;
            businessId: string;
            isHeadOffice: boolean;
        }[];
        verifications: {
            comments: string | null;
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: string;
            businessId: string;
            verificationType: string;
            verifiedBy: string | null;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string | null;
        phone: string;
        status: import("@prisma/client").$Enums.BusinessStatus;
        ownerId: string;
        marketId: string | null;
        businessName: string;
        businessType: import("@prisma/client").$Enums.BusinessType;
        verificationStatus: string;
        districtId: string | null;
    })[]>;
    approveBusiness(id: string, user: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string | null;
        phone: string;
        status: import("@prisma/client").$Enums.BusinessStatus;
        ownerId: string;
        marketId: string | null;
        businessName: string;
        businessType: import("@prisma/client").$Enums.BusinessType;
        verificationStatus: string;
        districtId: string | null;
    }>;
}
