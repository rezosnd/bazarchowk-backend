import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { VerifyPaymentDto } from './dto/verify-payment.dto';
export declare class PaymentsController {
    private readonly paymentsService;
    constructor(paymentsService: PaymentsService);
    createOrder(dto: CreatePaymentDto, user: any): Promise<{
        key: string | undefined;
        amount: any;
        currency: any;
        orderId: any;
        internalPaymentId: string;
    }>;
    verifyPayment(dto: VerifyPaymentDto, user: any): Promise<{
        success: boolean;
        message: string;
    }>;
}
