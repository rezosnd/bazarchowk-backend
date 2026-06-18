import { RolesService } from './roles.service';
import { CreateRoleDto } from './dto/create-role.dto';
export declare class RolesController {
    private readonly rolesService;
    constructor(rolesService: RolesService);
    createRole(createRoleDto: CreateRoleDto): Promise<{
        id: string;
        name: string;
    }>;
    findAll(): Promise<({
        permissions: {
            id: string;
            description: string | null;
            action: string;
        }[];
    } & {
        id: string;
        name: string;
    })[]>;
    assignRole(userId: string, roleName: string): Promise<{
        role: {
            id: string;
            name: string;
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
    }>;
    getAllPermissions(): Promise<{
        id: string;
        description: string | null;
        action: string;
    }[]>;
    createPermission(action: string, description: string): Promise<{
        id: string;
        description: string | null;
        action: string;
    }>;
}
