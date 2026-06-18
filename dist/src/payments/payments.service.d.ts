import { PrismaService } from '../prisma/prisma.service';
import { NotificationsService } from '../notifications/notifications.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { VerifyPaymentDto } from './dto/verify-payment.dto';
export declare class PaymentsService {
    private readonly prisma;
    private readonly notifications;
    private readonly logger;
    private razorpay;
    constructor(prisma: PrismaService, notifications: NotificationsService);
    createRazorpayOrder(userId: string, dto: CreatePaymentDto): Promise<{
        key: string | undefined;
        amount: any;
        currency: any;
        orderId: any;
        internalPaymentId: string;
    }>;
    verifyPayment(userId: string, dto: VerifyPaymentDto): Promise<{
        success: boolean;
        message: string;
    }>;
}
