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
var EmailService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EmailService = void 0;
const common_1 = require("@nestjs/common");
const nodemailer = __importStar(require("nodemailer"));
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const prisma_service_1 = require("../prisma/prisma.service");
let EmailService = EmailService_1 = class EmailService {
    prisma;
    logger = new common_1.Logger(EmailService_1.name);
    transporter;
    htmlTemplate;
    constructor(prisma) {
        this.prisma = prisma;
        this.transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || 'smtp.gmail.com',
            port: Number(process.env.SMTP_PORT) || 587,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });
        const templatePath = path.join(__dirname, 'templates', 'base-template.html');
        if (fs.existsSync(templatePath)) {
            this.htmlTemplate = fs.readFileSync(templatePath, 'utf8');
        }
        else {
            this.logger.warn('Email template not found! Using fallback text.');
            this.htmlTemplate = '{{MESSAGE}}';
        }
    }
    injectTemplate(payload) {
        return this.htmlTemplate
            .replace(/{{TITLE}}/g, payload.title)
            .replace(/{{CUSTOMER_NAME}}/g, payload.customerName)
            .replace(/{{MESSAGE}}/g, payload.message)
            .replace(/{{BUTTON_TEXT}}/g, payload.buttonText)
            .replace(/{{BUTTON_URL}}/g, payload.buttonUrl);
    }
    async sendTransactionalEmail(payload) {
        const htmlBody = this.injectTemplate(payload);
        try {
            await this.transporter.sendMail({
                from: `"BazarChowk" <${process.env.SMTP_USER}>`,
                to: payload.to,
                subject: payload.subject,
                html: htmlBody,
                attachments: payload.attachments,
            });
            await this.prisma.emailLog.create({
                data: {
                    toEmail: payload.to,
                    subject: payload.subject,
                    type: payload.type,
                    status: 'SENT'
                }
            });
            this.logger.log(`Email sent successfully to ${payload.to} (${payload.type})`);
            return true;
        }
        catch (error) {
            this.logger.error(`Failed to send email to ${payload.to}: ${error.message}`);
            await this.prisma.emailLog.create({
                data: {
                    toEmail: payload.to,
                    subject: payload.subject,
                    type: payload.type,
                    status: 'FAILED',
                    error: error.message
                }
            });
            return false;
        }
    }
    async sendWelcomeEmail(to, name) {
        return this.sendTransactionalEmail({
            to,
            subject: 'Welcome to BazarChowk!',
            type: 'WELCOME',
            title: 'Welcome Aboard!',
            customerName: name,
            message: 'Thank you for joining BazarChowk. You now have access to grocery, food, medicines, and services directly from your local market.',
            buttonText: 'Start Shopping',
            buttonUrl: 'https://bazarchowk.com',
        });
    }
    async sendRefundEmail(to, name, orderId, amount) {
        return this.sendTransactionalEmail({
            to,
            subject: `Refund Processed for Order ${orderId}`,
            type: 'REFUND',
            title: 'Refund Processed',
            customerName: name,
            message: `We have successfully processed a refund of Rs. ${amount} for your order ${orderId}. It should reflect in your account within 3-5 business days.`,
            buttonText: 'View Wallet',
            buttonUrl: `https://bazarchowk.com/wallet`,
        });
    }
    async sendTicketUpdateEmail(to, name, ticketId, updateMessage) {
        return this.sendTransactionalEmail({
            to,
            subject: `Update on Support Ticket #${ticketId}`,
            type: 'TICKET_UPDATE',
            title: 'Ticket Updated',
            customerName: name,
            message: updateMessage,
            buttonText: 'View Ticket',
            buttonUrl: `https://bazarchowk.com/support/${ticketId}`,
        });
    }
    async sendInvoiceEmailHtml(to, name, invoiceNumber, pdfBuffer) {
        return this.sendTransactionalEmail({
            to,
            subject: `Your BazarChowk Invoice: ${invoiceNumber}`,
            type: 'INVOICE',
            title: 'Tax Invoice Generated',
            customerName: name,
            message: `Please find attached your official tax invoice ${invoiceNumber} from BazarChowk.`,
            buttonText: 'View Order History',
            buttonUrl: 'https://bazarchowk.com/orders',
            attachments: [{ filename: `${invoiceNumber}.pdf`, content: pdfBuffer }]
        });
    }
};
exports.EmailService = EmailService;
exports.EmailService = EmailService = EmailService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], EmailService);
//# sourceMappingURL=email.service.js.map