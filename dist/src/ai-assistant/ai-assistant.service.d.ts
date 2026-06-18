import { PrismaService } from '../prisma/prisma.service';
export declare class AiAssistantService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    processSupportMessage(userId: string, ticketId: string, messageContent: string): Promise<{
        id: string;
        createdAt: Date;
        content: string;
        senderId: string | null;
        senderType: string;
        ticketId: string;
    }>;
    createTicket(userId: string, subject: string, category: string, initialMessage: string): Promise<{
        id: string;
        createdAt: Date;
        content: string;
        senderId: string | null;
        senderType: string;
        ticketId: string;
    }>;
}
