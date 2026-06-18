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
var CommunicationService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommunicationService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
let CommunicationService = CommunicationService_1 = class CommunicationService {
    prisma;
    notificationsService;
    logger = new common_1.Logger(CommunicationService_1.name);
    constructor(prisma, notificationsService) {
        this.prisma = prisma;
        this.notificationsService = notificationsService;
    }
    async createConversation(creatorId, dto) {
        if (dto.type === 'P2P' && dto.participantIds.length === 1) {
            const otherId = dto.participantIds[0];
            const existing = await this.prisma.conversation.findFirst({
                where: {
                    type: 'P2P',
                    participants: {
                        every: {
                            userId: { in: [creatorId, otherId] }
                        }
                    }
                },
                include: { participants: true }
            });
            if (existing && existing.participants.length === 2) {
                return existing;
            }
        }
        const participantData = [creatorId, ...dto.participantIds].map(id => ({
            userId: id,
            role: id === creatorId ? 'ADMIN' : 'MEMBER'
        }));
        return this.prisma.conversation.create({
            data: {
                type: dto.type,
                title: dto.title,
                orderId: dto.orderId,
                participants: {
                    create: participantData
                }
            },
            include: { participants: { include: { user: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } } } } }
        });
    }
    async getUserConversations(userId) {
        return this.prisma.conversation.findMany({
            where: {
                participants: { some: { userId } },
                isActive: true
            },
            include: {
                participants: { include: { user: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } } } },
                messages: { orderBy: { createdAt: 'desc' }, take: 1 }
            },
            orderBy: { updatedAt: 'desc' }
        });
    }
    async getMessages(conversationId, userId, page = 1, limit = 50) {
        const skip = (page - 1) * limit;
        const participant = await this.prisma.conversationParticipant.findUnique({
            where: { conversationId_userId: { conversationId, userId } }
        });
        if (!participant)
            throw new common_1.NotFoundException('Conversation not found or access denied');
        await this.prisma.conversationParticipant.update({
            where: { id: participant.id },
            data: { lastReadAt: new Date() }
        });
        const [data, total] = await Promise.all([
            this.prisma.message.findMany({
                where: { conversationId },
                skip, take: limit,
                orderBy: { createdAt: 'desc' },
                include: { sender: { select: { id: true, firstName: true, avatarUrl: true } }, attachments: true }
            }),
            this.prisma.message.count({ where: { conversationId } })
        ]);
        return { data: data.reverse(), total, page, limit };
    }
    async saveMessage(senderId, dto) {
        const participant = await this.prisma.conversationParticipant.findUnique({
            where: { conversationId_userId: { conversationId: dto.conversationId, userId: senderId } },
            include: { conversation: { include: { participants: true } } }
        });
        if (!participant)
            throw new common_1.BadRequestException('Not a participant in this conversation');
        const message = await this.prisma.message.create({
            data: {
                conversationId: dto.conversationId,
                senderId,
                content: dto.content,
                messageType: dto.messageType || 'TEXT',
                attachments: {
                    create: dto.attachmentUrls?.map(url => ({
                        fileUrl: url,
                        fileType: 'auto',
                        fileSize: 0
                    })) || []
                }
            },
            include: { sender: { select: { id: true, firstName: true, avatarUrl: true } }, attachments: true }
        });
        await this.prisma.conversation.update({
            where: { id: dto.conversationId },
            data: { updatedAt: new Date() }
        });
        const otherParticipants = participant.conversation.participants.filter(p => p.userId !== senderId);
        for (const p of otherParticipants) {
            await this.notificationsService.sendInAppNotification(p.userId, `New message`, dto.content.substring(0, 50) + (dto.content.length > 50 ? '...' : ''), 'CHAT');
        }
        return message;
    }
    async broadcastMessage(adminId, dto) {
        let broadcastConv = await this.prisma.conversation.findFirst({
            where: { type: 'BROADCAST', title: `BROADCAST_${dto.targetRole}` }
        });
        if (!broadcastConv) {
            broadcastConv = await this.prisma.conversation.create({
                data: { type: 'BROADCAST', title: `BROADCAST_${dto.targetRole}` }
            });
        }
        const message = await this.prisma.message.create({
            data: {
                conversationId: broadcastConv.id,
                senderId: adminId,
                content: dto.content,
                messageType: 'SYSTEM'
            }
        });
        this.logger.log(`Broadcasting message to all ${dto.targetRole}: ${dto.content}`);
        const users = await this.prisma.user.findMany({
            where: { role: { name: dto.targetRole }, isActive: true },
            select: { id: true }
        });
        await Promise.all(users.map(u => this.notificationsService.sendInAppNotification(u.id, 'Broadcast Message', dto.content, 'SYSTEM')));
        return message;
    }
};
exports.CommunicationService = CommunicationService;
exports.CommunicationService = CommunicationService = CommunicationService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService])
], CommunicationService);
//# sourceMappingURL=communication.service.js.map