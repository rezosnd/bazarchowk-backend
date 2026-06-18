"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationEventPayload = exports.AppointmentEventPayload = exports.PaymentEventPayload = exports.OrderEventPayload = void 0;
class OrderEventPayload {
    orderId;
    customerId;
    status;
    shopId;
    totalAmount;
}
exports.OrderEventPayload = OrderEventPayload;
class PaymentEventPayload {
    paymentId;
    orderId;
    amount;
    status;
}
exports.PaymentEventPayload = PaymentEventPayload;
class AppointmentEventPayload {
    appointmentId;
    providerId;
    customerId;
    status;
}
exports.AppointmentEventPayload = AppointmentEventPayload;
class NotificationEventPayload {
    userId;
    title;
    body;
    type;
}
exports.NotificationEventPayload = NotificationEventPayload;
//# sourceMappingURL=events.dto.js.map