import { AiAssistantService } from './ai-assistant.service';
export declare class AiAssistantController {
    private readonly aiService;
    constructor(aiService: AiAssistantService);
    createTicket(dto: {
        subject: string;
        category: string;
        message: string;
    }, user: any): Promise<{
        id: string;
        createdAt: Date;
        content: string;
        senderId: string | null;
        senderType: string;
        ticketId: string;
    }>;
    sendMessage(ticketId: string, message: string, user: any): Promise<{
        id: string;
        createdAt: Date;
        content: string;
        senderId: string | null;
        senderType: string;
        ticketId: string;
    }>;
}
