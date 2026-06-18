"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var NotificationsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const admin = require('firebase-admin');
let NotificationsService = NotificationsService_1 = class NotificationsService {
    prisma;
    logger = new common_1.Logger(NotificationsService_1.name);
    firebaseInitialized = false;
    constructor(prisma) {
        this.prisma = prisma;
        this.initializeFirebase();
    }
    initializeFirebase() {
        try {
            if (!admin.apps.length) {
                if (process.env.FIREBASE_PROJECT_ID) {
                    admin.initializeApp({
                        credential: admin.credential.cert({
                            projectId: process.env.FIREBASE_PROJECT_ID,
                            clientEmail: process.env.FIREBASE_CLIENT_EMAIL,
                            privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
                        }),
                    });
                    this.firebaseInitialized = true;
                    this.logger.log('Firebase Admin initialized successfully');
                }
                else {
                    this.logger.warn('Firebase credentials not found. Push notifications will be mocked.');
                }
            }
            else {
                this.firebaseInitialized = true;
            }
        }
        catch (error) {
            this.logger.error('Failed to initialize Firebase Admin', error);
        }
    }
    async registerDeviceToken(userId, token, deviceOs) {
        return this.prisma.deviceToken.upsert({
            where: { token },
            update: { userId, deviceOs },
            create: { userId, token, deviceOs },
        });
    }
    async removeDeviceToken(token) {
        try {
            await this.prisma.deviceToken.delete({ where: { token } });
        }
        catch (e) {
        }
    }
    async sendInAppNotification(userId, title, message, type = 'SYSTEM') {
        const notification = await this.prisma.notification.create({
            data: {
                userId,
                title,
                message,
                type,
            },
        });
        this.sendPushNotification(userId, title, message).catch(err => {
            this.logger.error(`Failed to send push notification to user \${userId}`, err);
        });
        return notification;
    }
    async sendPushNotification(userId, title, body) {
        if (!this.firebaseInitialized) {
            this.logger.log(`[MOCK PUSH] To: \${userId} | Title: \${title} | Body: \${body}`);
            return;
        }
        const tokens = await this.prisma.deviceToken.findMany({
            where: { userId },
            select: { token: true },
        });
        if (tokens.length === 0)
            return;
        const messages = tokens.map(t => ({
            notification: { title, body },
            token: t.token,
        }));
        try {
            const response = await admin.messaging().sendEach(messages);
            this.logger.log(`FCM Push sent. Success: \${response.successCount}, Failures: \${response.failureCount}`);
            response.responses.forEach((res, idx) => {
                if (!res.success && res.error?.code === 'messaging/registration-token-not-registered') {
                    this.removeDeviceToken(tokens[idx].token);
                }
            });
        }
        catch (error) {
            this.logger.error('Error sending FCM push', error);
        }
    }
    async getUserNotifications(userId) {
        return this.prisma.notification.findMany({
            where: { userId },
            orderBy: { createdAt: 'desc' },
            take: 50,
        });
    }
    async markAsRead(userId, notificationId) {
        return this.prisma.notification.updateMany({
            where: { id: notificationId, userId },
            data: { isRead: true },
        });
    }
    async markAllAsRead(userId) {
        return this.prisma.notification.updateMany({
            where: { userId, isRead: false },
            data: { isRead: true },
        });
    }
};
exports.NotificationsService = NotificationsService;
exports.NotificationsService = NotificationsService = NotificationsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], NotificationsService);
//# sourceMappingURL=notifications.service.js.map