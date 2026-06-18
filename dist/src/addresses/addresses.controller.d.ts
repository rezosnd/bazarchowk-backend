import { AddressesService } from './addresses.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';
export declare class AddressesController {
    private readonly addressesService;
    constructor(addressesService: AddressesService);
    create(user: any, createAddressDto: CreateAddressDto): Promise<{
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
    }>;
    findAll(user: any): import("@prisma/client").Prisma.PrismaPromise<{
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
    }[]>;
    findOne(id: string, user: any): Promise<{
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
    }>;
    update(id: string, user: any, updateAddressDto: UpdateAddressDto): Promise<{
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
    }>;
    remove(id: string, user: any): Promise<{
        message: string;
    }>;
    setDefault(id: string, user: any): Promise<{
        message: string;
    }>;
}
