import { PrismaService } from '../prisma/prisma.service';
import { CreateTicketDto, AddMessageDto, UpdateTicketStatusDto } from './dto/support.dto';
export declare class SupportService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    createTicket(userId: string, dto: CreateTicketDto): Promise<{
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
    getUserTickets(userId: string): Promise<({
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
    getTicketDetails(userId: string, ticketId: string, isAdmin?: boolean): Promise<{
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
    addMessage(userId: string, ticketId: string, dto: AddMessageDto, senderType?: 'USER' | 'ADMIN'): Promise<{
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
    getAllTicketsForAdmin(status?: string): Promise<({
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
}
