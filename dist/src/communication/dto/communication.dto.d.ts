export declare enum ConversationType {
    P2P = "P2P",
    GROUP = "GROUP",
    SHOP_CUSTOMER = "SHOP_CUSTOMER",
    RIDER_CUSTOMER = "RIDER_CUSTOMER",
    SUPPORT = "SUPPORT",
    BROADCAST = "BROADCAST"
}
export declare enum MessageType {
    TEXT = "TEXT",
    IMAGE = "IMAGE",
    AUDIO = "AUDIO",
    SYSTEM = "SYSTEM"
}
export declare class CreateConversationDto {
    type: ConversationType;
    title?: string;
    orderId?: string;
    participantIds: string[];
}
export declare class SendMessageDto {
    conversationId: string;
    content: string;
    messageType?: MessageType;
    attachmentUrls?: string[];
}
export declare class BroadcastMessageDto {
    content: string;
    targetRole: string;
}
