import { NotificationsService } from './notifications.service';
import { RegisterDeviceDto } from './dto/register-device.dto';
export declare class NotificationsController {
    private readonly notificationsService;
    constructor(notificationsService: NotificationsService);
    registerDevice(dto: RegisterDeviceDto, user: any): Promise<{
        id: string;
        token: string;
        userId: string;
        deviceOs: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    removeDevice(token: string): Promise<void>;
    getNotifications(user: any): Promise<{
        message: string;
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        type: string;
        isRead: boolean;
    }[]>;
    markAsRead(id: string, user: any): Promise<import("@prisma/client").Prisma.BatchPayload>;
    markAllAsRead(user: any): Promise<import("@prisma/client").Prisma.BatchPayload>;
}
