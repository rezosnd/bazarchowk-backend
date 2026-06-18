export declare class CreateTicketDto {
    subject: string;
    category: string;
    initialMessage?: string;
}
export declare class AddMessageDto {
    content: string;
}
export declare enum TicketStatus {
    OPEN = "OPEN",
    IN_PROGRESS = "IN_PROGRESS",
    RESOLVED = "RESOLVED",
    CLOSED = "CLOSED"
}
export declare class UpdateTicketStatusDto {
    status: TicketStatus;
}
