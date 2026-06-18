import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { CreateConversationDto, SendMessageDto, BroadcastMessageDto } from './dto/communication.dto';
export declare class CommunicationService {
    private readonly prisma;
    private readonly notificationsService;
    private readonly logger;
    constructor(prisma: PrismaService, notificationsService: NotificationsService);
    createConversation(creatorId: string, dto: CreateConversationDto): Promise<{
        participants: {
            role: string;
            id: string;
            userId: string;
            conversationId: string;
            lastReadAt: Date | null;
            joinedAt: Date;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string | null;
        type: string;
        isActive: boolean;
        orderId: string | null;
    }>;
    getUserConversations(userId: string): Promise<({
        messages: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            content: string;
            senderId: string | null;
            conversationId: string;
            messageType: string;
        }[];
        participants: ({
            user: {
                id: string;
                firstName: string | null;
                lastName: string | null;
                avatarUrl: string | null;
            };
        } & {
            role: string;
            id: string;
            userId: string;
            conversationId: string;
            lastReadAt: Date | null;
            joinedAt: Date;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string | null;
        type: string;
        isActive: boolean;
        orderId: string | null;
    })[]>;
    getMessages(conversationId: string, userId: string, page?: number, limit?: number): Promise<{
        data: ({
            sender: {
                id: string;
                firstName: string | null;
                avatarUrl: string | null;
            } | null;
            attachments: {
                id: string;
                createdAt: Date;
                messageId: string;
                fileUrl: string;
                fileType: string;
                fileSize: number;
            }[];
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            content: string;
            senderId: string | null;
            conversationId: string;
            messageType: string;
        })[];
        total: number;
        page: number;
        limit: number;
    }>;
    saveMessage(senderId: string, dto: SendMessageDto): Promise<{
        sender: {
            id: string;
            firstName: string | null;
            avatarUrl: string | null;
        } | null;
        attachments: {
            id: string;
            createdAt: Date;
            messageId: string;
            fileUrl: string;
            fileType: string;
            fileSize: number;
        }[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        content: string;
        senderId: string | null;
        conversationId: string;
        messageType: string;
    }>;
    broadcastMessage(adminId: string, dto: BroadcastMessageDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        content: string;
        senderId: string | null;
        conversationId: string;
        messageType: string;
    }>;
}
