import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { CommunicationService } from './communication.service';
import { SendMessageDto } from './dto/communication.dto';
export declare class CommunicationGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private readonly communicationService;
    server: Server;
    private readonly logger;
    private activeUsers;
    constructor(communicationService: CommunicationService);
    handleConnection(client: Socket): void;
    handleDisconnect(client: Socket): void;
    handleJoinConversation(client: Socket, conversationId: string): {
        status: string;
        conversationId: string;
    };
    handleLeaveConversation(client: Socket, conversationId: string): {
        status: string;
        conversationId: string;
    };
    handleSendMessage(client: Socket, payload: SendMessageDto): Promise<{
        status: string;
        message: {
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
        };
        error?: undefined;
    } | {
        error: any;
        status?: undefined;
        message?: undefined;
    }>;
    handleTyping(client: Socket, conversationId: string): void;
}
