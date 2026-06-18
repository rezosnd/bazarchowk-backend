import { CommunicationService } from './communication.service';
import { CreateConversationDto, SendMessageDto, BroadcastMessageDto } from './dto/communication.dto';
export declare class CommunicationController {
    private readonly communicationService;
    constructor(communicationService: CommunicationService);
    createConversation(user: any, dto: CreateConversationDto): Promise<{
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
    getUserConversations(user: any): Promise<({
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
    getMessages(user: any, conversationId: string, page?: string, limit?: string): Promise<{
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
    sendMessage(user: any, dto: SendMessageDto): Promise<{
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
    broadcastMessage(user: any, dto: BroadcastMessageDto): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        content: string;
        senderId: string | null;
        conversationId: string;
        messageType: string;
    }>;
}
