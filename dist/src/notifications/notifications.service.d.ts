import { PrismaService } from '../prisma/prisma.service';
export declare class NotificationsService {
    private readonly prisma;
    private readonly logger;
    private firebaseInitialized;
    constructor(prisma: PrismaService);
    private initializeFirebase;
    registerDeviceToken(userId: string, token: string, deviceOs?: string): Promise<{
        id: string;
        token: string;
        userId: string;
        deviceOs: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    removeDeviceToken(token: string): Promise<void>;
    sendInAppNotification(userId: string, title: string, message: string, type?: string): Promise<{
        message: string;
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        type: string;
        isRead: boolean;
    }>;
    private sendPushNotification;
    getUserNotifications(userId: string): Promise<{
        message: string;
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        type: string;
        isRead: boolean;
    }[]>;
    markAsRead(userId: string, notificationId: string): Promise<import("@prisma/client").Prisma.BatchPayload>;
    markAllAsRead(userId: string): Promise<import("@prisma/client").Prisma.BatchPayload>;
}
