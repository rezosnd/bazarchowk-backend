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
Object.defineProperty(exports, "__esModule", { value: true });
exports.BillingService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const client_1 = require("@prisma/client");
const uuid_1 = require("uuid");
const PDFDocument = require('pdfkit');
const nodemailer = __importStar(require("nodemailer"));
let BillingService = class BillingService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async generateOrderInvoice(orderId) {
        const order = await this.prisma.order.findUnique({
            where: { id: orderId },
            include: {
                customer: true,
                deliveryAddress: true,
                shop: { include: { documents: true } },
                items: { include: { productVariant: { include: { product: true } } } }
            }
        });
        if (!order)
            throw new common_1.NotFoundException('Order not found');
        const invoiceNumber = `INV-ORD-${new Date().getFullYear()}-${(0, uuid_1.v4)().substring(0, 8).toUpperCase()}`;
        const subtotal = order.subtotal;
        const cgst = order.taxAmount / 2;
        const sgst = order.taxAmount / 2;
        const grandTotal = order.totalAmount;
        const invoice = await this.prisma.invoice.create({
            data: {
                invoiceNumber,
                type: client_1.InvoiceType.ORDER,
                status: client_1.InvoiceStatus.ISSUED,
                userId: order.customerId,
                shopId: order.shopId,
                orderId: order.id,
                referenceId: order.orderNumber,
                billingName: `${order.customer.firstName || ''} ${order.customer.lastName || ''}`.trim(),
                billingAddress: `${order.deliveryAddress.addressLine1}, ${order.deliveryAddress.city}`,
                billingPhone: order.customer.phone || '',
                supplierName: order.shop.name,
                supplierAddress: `${order.shop.address}, ${order.shop.city}`,
                subtotal,
                totalDiscount: order.discount,
                totalTax: order.taxAmount,
                grandTotal,
                items: {
                    create: order.items.map(item => ({
                        name: item.productVariant.product.name,
                        quantity: item.quantity,
                        unitPrice: item.priceAtTime,
                        totalPrice: item.priceAtTime * item.quantity
                    }))
                },
                taxes: {
                    create: [
                        { taxName: 'CGST', taxRate: 9.0, taxAmount: cgst },
                        { taxName: 'SGST', taxRate: 9.0, taxAmount: sgst }
                    ]
                }
            },
            include: { items: true, taxes: true }
        });
        const pdfBuffer = await this.generatePdfBuffer(invoice);
        const pdfUrl = `https://cdn.bazarchowk.com/invoices/${invoice.invoiceNumber}.pdf`;
        const updatedInvoice = await this.prisma.invoice.update({
            where: { id: invoice.id },
            data: { pdfUrl }
        });
        if (order.customer.email) {
            await this.sendInvoiceEmail(order.customer.email, invoice, pdfBuffer);
            await this.prisma.invoiceEmail.create({
                data: {
                    invoiceId: invoice.id,
                    emailTo: order.customer.email,
                    status: 'SENT'
                }
            });
        }
        return updatedInvoice;
    }
    async generateSettlementInvoice(shopId, amount) {
        const shop = await this.prisma.shop.findUnique({ where: { id: shopId }, include: { owner: true } });
        if (!shop)
            throw new common_1.NotFoundException('Shop not found');
        const invoiceNumber = `INV-SET-${new Date().getFullYear()}-${(0, uuid_1.v4)().substring(0, 8).toUpperCase()}`;
        const commissionRate = 0.10;
        const commission = amount * commissionRate;
        const cgst = commission * 0.09;
        const sgst = commission * 0.09;
        const grandTotal = commission + cgst + sgst;
        return this.prisma.invoice.create({
            data: {
                invoiceNumber,
                type: client_1.InvoiceType.SETTLEMENT,
                status: client_1.InvoiceStatus.ISSUED,
                shopId: shop.id,
                userId: shop.ownerId,
                referenceId: `SETTLEMENT-${Date.now()}`,
                billingName: shop.name,
                billingAddress: shop.address,
                supplierName: "BazarChowk Pvt Ltd",
                supplierAddress: "Dhanbad, Jharkhand, India",
                subtotal: commission,
                totalTax: cgst + sgst,
                grandTotal,
                items: {
                    create: [{ name: 'Platform Commission', quantity: 1, unitPrice: commission, totalPrice: commission }]
                },
                taxes: {
                    create: [
                        { taxName: 'CGST', taxRate: 9.0, taxAmount: cgst },
                        { taxName: 'SGST', taxRate: 9.0, taxAmount: sgst }
                    ]
                }
            }
        });
    }
    async generateRefundCreditNote(invoiceId, amount, reason) {
        const invoice = await this.prisma.invoice.findUnique({ where: { id: invoiceId } });
        if (!invoice)
            throw new common_1.NotFoundException('Invoice not found');
        const creditNoteNum = `CN-${new Date().getFullYear()}-${(0, uuid_1.v4)().substring(0, 8).toUpperCase()}`;
        const creditNote = await this.prisma.creditNote.create({
            data: {
                creditNoteNum,
                invoiceId,
                reason,
                amount
            }
        });
        await this.prisma.invoice.update({
            where: { id: invoiceId },
            data: { status: client_1.InvoiceStatus.REFUNDED }
        });
        return creditNote;
    }
    async getAllInvoices() {
        return this.prisma.invoice.findMany({
            orderBy: { issuedAt: 'desc' },
            include: { items: true, taxes: true, creditNotes: true, payments: true }
        });
    }
    async getInvoiceById(id) {
        const invoice = await this.prisma.invoice.findUnique({
            where: { id },
            include: { items: true, taxes: true, creditNotes: true, payments: true }
        });
        if (!invoice)
            throw new common_1.NotFoundException('Invoice not found');
        if (invoice.userId) {
            await this.prisma.invoiceDownload.create({
                data: { invoiceId: invoice.id, userId: invoice.userId }
            });
        }
        return invoice;
    }
    async generatePdfBuffer(invoice) {
        return new Promise((resolve) => {
            const doc = new PDFDocument();
            const buffers = [];
            doc.on('data', buffers.push.bind(buffers));
            doc.on('end', () => {
                resolve(Buffer.concat(buffers));
            });
            doc.fontSize(25).text('TAX INVOICE', { align: 'center' });
            doc.fontSize(12).text(`Invoice No: ${invoice.invoiceNumber}`);
            doc.text(`Date: ${invoice.issuedAt}`);
            doc.moveDown();
            doc.text(`Billed To: ${invoice.billingName}`);
            doc.text(invoice.billingAddress);
            doc.moveDown();
            doc.text(`Grand Total: Rs. ${invoice.grandTotal}`);
            doc.end();
        });
    }
    async sendInvoiceEmail(to, invoice, pdfBuffer) {
        const transporter = nodemailer.createTransport({
            host: process.env.SMTP_HOST || 'smtp.gmail.com',
            port: Number(process.env.SMTP_PORT) || 587,
            auth: {
                user: process.env.SMTP_USER,
                pass: process.env.SMTP_PASS,
            },
        });
        try {
            await transporter.sendMail({
                from: `"BazarChowk Billing" <${process.env.SMTP_USER}>`,
                to,
                subject: `Your BazarChowk Invoice: ${invoice.invoiceNumber}`,
                text: `Dear ${invoice.billingName},\n\nPlease find attached your invoice ${invoice.invoiceNumber} for Rs. ${invoice.grandTotal}.\n\nThank you for shopping with BazarChowk!`,
                attachments: [
                    {
                        filename: `${invoice.invoiceNumber}.pdf`,
                        content: pdfBuffer,
                    },
                ],
            });
        }
        catch (error) {
            console.error('Failed to send email:', error);
        }
    }
};
exports.BillingService = BillingService;
exports.BillingService = BillingService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BillingService);
//# sourceMappingURL=billing.service.js.map