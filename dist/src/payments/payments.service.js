"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var PaymentsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
const client_1 = require("@prisma/client");
const crypto = __importStar(require("crypto"));
const Razorpay = require('razorpay');
let PaymentsService = PaymentsService_1 = class PaymentsService {
    prisma;
    notifications;
    logger = new common_1.Logger(PaymentsService_1.name);
    razorpay;
    constructor(prisma, notifications) {
        this.prisma = prisma;
        this.notifications = notifications;
        if (process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) {
            this.razorpay = new Razorpay({
                key_id: process.env.RAZORPAY_KEY_ID,
                key_secret: process.env.RAZORPAY_KEY_SECRET,
            });
        }
        else {
            this.logger.warn('Razorpay keys missing. Payments will fail in production.');
        }
    }
    async createRazorpayOrder(userId, dto) {
        const order = await this.prisma.order.findUnique({
            where: { id: dto.orderId },
        });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        if (order.customerId !== userId)
            throw new common_1.BadRequestException('Not your order');
        if (order.paymentMethod !== client_1.PaymentMethod.RAZORPAY) {
            throw new common_1.BadRequestException('Order is not set to Razorpay payment method');
        }
        if (order.paymentStatus === client_1.PaymentStatus.PAID) {
            throw new common_1.BadRequestException('Order is already paid');
        }
        if (!this.razorpay) {
            throw new common_1.BadRequestException('Razorpay is not configured');
        }
        try {
            const amountInPaise = Math.round(order.totalAmount * 100);
            const razorpayOrder = await this.razorpay.orders.create({
                amount: amountInPaise,
                currency: 'INR',
                receipt: `rcpt_\${order.orderNumber}`,
            });
            const payment = await this.prisma.payment.upsert({
                where: { orderId: order.id },
                update: {
                    razorpayOrderId: razorpayOrder.id,
                    amount: order.totalAmount,
                },
                create: {
                    orderId: order.id,
                    razorpayOrderId: razorpayOrder.id,
                    amount: order.totalAmount,
                },
            });
            return {
                key: process.env.RAZORPAY_KEY_ID,
                amount: razorpayOrder.amount,
                currency: razorpayOrder.currency,
                orderId: razorpayOrder.id,
                internalPaymentId: payment.id,
            };
        }
        catch (error) {
            this.logger.error('Failed to create Razorpay order', error);
            throw new common_1.BadRequestException('Payment gateway error');
        }
    }
    async verifyPayment(userId, dto) {
        const payment = await this.prisma.payment.findUnique({
            where: { razorpayOrderId: dto.razorpayOrderId },
            include: { order: { include: { shop: true } } },
        });
        if (!payment) {
            throw new common_1.NotFoundException('Payment record not found');
        }
        const secret = process.env.RAZORPAY_KEY_SECRET || '';
        const generatedSignature = crypto
            .createHmac('sha256', secret)
            .update(dto.razorpayOrderId + '|' + dto.razorpayPaymentId)
            .digest('hex');
        if (generatedSignature !== dto.razorpaySignature) {
            await this.prisma.payment.update({
                where: { id: payment.id },
                data: { status: client_1.PaymentStatus.FAILED },
            });
            await this.prisma.order.update({
                where: { id: payment.orderId },
                data: { paymentStatus: client_1.PaymentStatus.FAILED },
            });
            throw new common_1.BadRequestException('Invalid payment signature');
        }
        await this.prisma.$transaction([
            this.prisma.payment.update({
                where: { id: payment.id },
                data: {
                    razorpayPaymentId: dto.razorpayPaymentId,
                    razorpaySignature: dto.razorpaySignature,
                    status: client_1.PaymentStatus.PAID,
                },
            }),
            this.prisma.order.update({
                where: { id: payment.orderId },
                data: { paymentStatus: client_1.PaymentStatus.PAID },
            }),
        ]);
        await this.notifications.sendInAppNotification(payment.order.customerId, 'Payment Successful', `Your payment for order \${payment.order.orderNumber} was successful.`, 'PAYMENT');
        await this.notifications.sendInAppNotification(payment.order.shop.ownerId, 'Payment Received', `Online payment of ₹\${payment.amount} received for order \${payment.order.orderNumber}`, 'PAYMENT');
        return { success: true, message: 'Payment verified successfully' };
    }
};
exports.PaymentsService = PaymentsService;
exports.PaymentsService = PaymentsService = PaymentsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService])
], PaymentsService);
//# sourceMappingURL=payments.service.js.map