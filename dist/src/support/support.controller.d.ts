import { SupportService } from './support.service';
import { CreateTicketDto, AddMessageDto, UpdateTicketStatusDto } from './dto/support.dto';
export declare class SupportController {
    private readonly supportService;
    constructor(supportService: SupportService);
    createTicket(req: any, dto: CreateTicketDto): Promise<{
        messages: {
            id: string;
            createdAt: Date;
            content: string;
            senderId: string | null;
            senderType: string;
            ticketId: string;
        }[];
    } & {
        category: string;
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        subject: string;
    }>;
    getUserTickets(req: any): Promise<({
        messages: {
            id: string;
            createdAt: Date;
            content: string;
            senderId: string | null;
            senderType: string;
            ticketId: string;
        }[];
    } & {
        category: string;
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        subject: string;
    })[]>;
    getTicketDetails(req: any, ticketId: string): Promise<{
        user: {
            id: string;
            firstName: string | null;
            lastName: string | null;
            phone: string | null;
        };
        messages: {
            id: string;
            createdAt: Date;
            content: string;
            senderId: string | null;
            senderType: string;
            ticketId: string;
        }[];
    } & {
        category: string;
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        subject: string;
    }>;
    addMessage(req: any, ticketId: string, dto: AddMessageDto): Promise<{
        id: string;
        createdAt: Date;
        content: string;
        senderId: string | null;
        senderType: string;
        ticketId: string;
    }>;
    getAllTickets(status?: string): Promise<({
        user: {
            firstName: string | null;
            lastName: string | null;
            phone: string | null;
        };
    } & {
        category: string;
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        subject: string;
    })[]>;
    getAdminTicketDetails(req: any, ticketId: string): Promise<{
        user: {
            id: string;
            firstName: string | null;
            lastName: string | null;
            phone: string | null;
        };
        messages: {
            id: string;
            createdAt: Date;
            content: string;
            senderId: string | null;
            senderType: string;
            ticketId: string;
        }[];
    } & {
        category: string;
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        subject: string;
    }>;
    addAdminMessage(req: any, ticketId: string, dto: AddMessageDto): Promise<{
        id: string;
        createdAt: Date;
        content: string;
        senderId: string | null;
        senderType: string;
        ticketId: string;
    }>;
    updateTicketStatus(ticketId: string, dto: UpdateTicketStatusDto): Promise<{
        category: string;
        id: string;
        userId: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        subject: string;
    }>;
}
