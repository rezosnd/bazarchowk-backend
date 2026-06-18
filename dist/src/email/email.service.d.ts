import { PrismaService } from '../prisma/prisma.service';
interface EmailPayload {
    to: string;
    subject: string;
    type: string;
    title: string;
    customerName: string;
    message: string;
    buttonText: string;
    buttonUrl: string;
    attachments?: any[];
}
export declare class EmailService {
    private readonly prisma;
    private readonly logger;
    private transporter;
    private htmlTemplate;
    constructor(prisma: PrismaService);
    private injectTemplate;
    sendTransactionalEmail(payload: EmailPayload): Promise<boolean>;
    sendWelcomeEmail(to: string, name: string): Promise<boolean>;
    sendRefundEmail(to: string, name: string, orderId: string, amount: string): Promise<boolean>;
    sendTicketUpdateEmail(to: string, name: string, ticketId: string, updateMessage: string): Promise<boolean>;
    sendInvoiceEmailHtml(to: string, name: string, invoiceNumber: string, pdfBuffer: Buffer): Promise<boolean>;
}
export {};
