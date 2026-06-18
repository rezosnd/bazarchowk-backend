import { PrismaService } from '../prisma/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    getProfile(userId: string): Promise<{
        role: {
            permissions: {
                id: string;
                description: string | null;
                action: string;
            }[];
        } & {
            id: string;
            name: string;
        };
        id: string;
        createdAt: Date;
        updatedAt: Date;
        email: string | null;
        firstName: string | null;
        lastName: string | null;
        phone: string | null;
        referralCode: string;
        avatarUrl: string | null;
        isGuest: boolean;
        isActive: boolean;
        languagePref: string;
        kycStatus: string;
    }>;
    updateProfile(userId: string, updateProfileDto: UpdateProfileDto): Promise<{
        id: string;
        updatedAt: Date;
        email: string | null;
        firstName: string | null;
        lastName: string | null;
        avatarUrl: string | null;
        languagePref: string;
        kycStatus: string;
    }>;
    deleteAccount(userId: string): Promise<{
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
    updateKycStatus(userId: string, status: string): Promise<{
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
}
