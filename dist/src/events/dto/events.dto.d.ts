export declare class OrderEventPayload {
    orderId: string;
    customerId: string;
    status: string;
    shopId?: string;
    totalAmount?: number;
}
export declare class PaymentEventPayload {
    paymentId: string;
    orderId: string;
    amount: number;
    status: string;
}
export declare class AppointmentEventPayload {
    appointmentId: string;
    providerId: string;
    customerId: string;
    status: string;
}
export declare class NotificationEventPayload {
    userId: string;
    title: string;
    body: string;
    type: string;
}
