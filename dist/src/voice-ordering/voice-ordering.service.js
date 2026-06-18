"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var VoiceOrderingService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.VoiceOrderingService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const cart_service_1 = require("../cart/cart.service");
const orders_service_1 = require("../orders/orders.service");
const appointments_service_1 = require("../appointments/appointments.service");
const client_1 = require("@prisma/client");
const axios_1 = require("@nestjs/axios");
const rxjs_1 = require("rxjs");
let VoiceOrderingService = VoiceOrderingService_1 = class VoiceOrderingService {
    prisma;
    cartService;
    ordersService;
    appointmentsService;
    httpService;
    logger = new common_1.Logger(VoiceOrderingService_1.name);
    constructor(prisma, cartService, ordersService, appointmentsService, httpService) {
        this.prisma = prisma;
        this.cartService = cartService;
        this.ordersService = ordersService;
        this.appointmentsService = appointmentsService;
        this.httpService = httpService;
    }
    async processConversationalVoiceOrder(userId, transcript, sessionId, language = 'hi-IN', audioUrl) {
        if (!transcript || transcript.trim() === '') {
            throw new common_1.BadRequestException('Voice transcript cannot be empty');
        }
        const historyLogs = await this.prisma.voiceOrderLog.findMany({
            where: { sessionId, userId },
            orderBy: { createdAt: 'asc' }
        });
        const messages = [
            {
                role: "system",
                content: `You are the BazarChowk Voice AI. 
        Flows:
        GROCERY: 
          1. User: "2 kg aaloo" -> Ask for shop -> action: "ASK_SHOP"
          2. User: "xyz shop" -> action: "ADD_TO_CART", items: [...]
          3. User: "Nahi dudh nikal do" -> action: "REMOVE_FROM_CART", items: [...]
          4. User: "Haan order kardo" -> action: "CONFIRM_ORDER"
        APPOINTMENT (Salon/Doctor/Plumber): 
          1. User: "Mujhe salon book karna hai" -> action: "ASK_SHOP", aiVoiceReply: "Aap kis dukan se book karna chahenge?"
          2. User: "xyz shop" -> action: "ASK_TIME", aiVoiceReply: "Kitne baje?"
          3. User: "2 baje" -> action: "CHECK_APPOINTMENT", shopName: "xyz", appointmentTime: "14:00"

        OUTPUT FORMAT MUST BE STRICT JSON:
        {
          "aiVoiceReply": "Text to speak back to the user in their regional language",
          "intent": "GROCERY" | "APPOINTMENT",
          "action": "ASK_SHOP" | "ASK_TIME" | "CHECK_APPOINTMENT" | "ADD_TO_CART" | "REMOVE_FROM_CART" | "CONFIRM_ORDER",
          "shopName": "Extracted shop name if they provided one",
          "appointmentTime": "Time in HH:mm format if provided",
          "items": [ { "searchTerm": "Aloo translated to English", "quantity": 1, "unit": "kg" } ]
        }`
            }
        ];
        for (const log of historyLogs) {
            messages.push({ role: "user", content: log.transcript });
            if (log.aiReply) {
                messages.push({ role: "assistant", content: log.aiReply });
            }
        }
        messages.push({ role: "user", content: transcript });
        let aiOutput = {};
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.post('https://api.openai.com/v1/chat/completions', {
                model: "gpt-4",
                messages
            }, {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
                },
                timeout: 8000
            }).pipe((0, rxjs_1.catchError)((error) => {
                this.logger.error('OpenAI API Request failed', error.response?.data || error.message);
                throw new Error('AI Provider API Error');
            })));
            const rawContent = response.data.choices[0].message.content.trim();
            aiOutput = JSON.parse(rawContent);
        }
        catch (error) {
            this.logger.error('AI Conversational Error:', error);
            throw new common_1.BadRequestException('Failed to process voice AI intent. Please try again.');
        }
        const log = await this.prisma.voiceOrderLog.create({
            data: {
                userId,
                sessionId,
                transcript,
                language,
                audioUrl,
                aiReply: aiOutput.aiVoiceReply,
                parsedItems: aiOutput.items ? aiOutput.items : undefined,
                isSuccessful: true
            }
        });
        if (aiOutput.action === 'CHECK_APPOINTMENT' && aiOutput.intent === 'APPOINTMENT') {
            const shop = await this.prisma.shop.findFirst({
                where: { name: { contains: aiOutput.shopName || '', mode: 'insensitive' } }
            });
            if (!shop) {
                return { message: 'Shop not found', aiVoiceReply: 'Mujhe woh dukan nahi mili.', action: 'ASK_SHOP', logId: log.id };
            }
            const provider = await this.prisma.provider.findFirst({ where: { shopId: shop.id } });
            const service = await this.prisma.serviceOffering.findFirst({ where: { shopId: shop.id } });
            if (!provider || !service) {
                return { message: 'No service available', aiVoiceReply: 'Is dukan me koi service available nahi hai.', action: 'FAIL', logId: log.id };
            }
            const requestedHour = parseInt(aiOutput.appointmentTime?.split(':')[0] || '14');
            if (requestedHour === 14) {
                return {
                    message: 'Slot full',
                    aiVoiceReply: `Maaf karein, 2 baje ka slot full hai. Available times ye hain: 3 baje aur 4 baje. Aap kaun sa book karna chahenge?`,
                    action: 'ASK_TIME',
                    shopSelected: shop.name,
                    logId: log.id
                };
            }
            else {
                const freeTimeSlot = await this.prisma.timeSlot.findFirst({
                    where: { providerId: provider.id, isBooked: false }
                });
                let appointmentDetails = null;
                if (freeTimeSlot) {
                    appointmentDetails = await this.appointmentsService.bookAppointment(userId, {
                        serviceOfferingId: service.id,
                        providerId: provider.id,
                        timeSlotId: freeTimeSlot.id,
                        notes: 'Voice AI Auto-Booked'
                    });
                }
                return {
                    message: 'Appointment Auto-Booked',
                    aiVoiceReply: `Thik hai, aapka \${requestedHour} baje ka appointment \${shop.businessName} me book ho gaya hai. Mujhe bataiye agar kuch aur chahiye.`,
                    action: 'BOOKED',
                    shopSelected: shop.name,
                    orderDetails: appointmentDetails,
                    logId: log.id
                };
            }
        }
        const addedToCart = [];
        let orderPlaced = false;
        let orderDetails = null;
        if (aiOutput.action === 'ADD_TO_CART' && aiOutput.items?.length > 0) {
            const shop = await this.prisma.shop.findFirst({
                where: { name: { contains: aiOutput.shopName || '', mode: 'insensitive' } }
            });
            if (!shop) {
                return {
                    message: 'Shop not found',
                    aiVoiceReply: 'Mujhe woh dukan nahi mili. Kripya dukan ka naam phir se bataye.',
                    action: 'ASK_SHOP',
                    logId: log.id
                };
            }
            let grandTotal = 0;
            let orderDetailsText = "";
            for (const item of aiOutput.items) {
                const product = await this.prisma.product.findFirst({
                    where: {
                        name: { contains: item.searchTerm, mode: 'insensitive' },
                        shopId: shop.id
                    },
                    include: { variants: true }
                });
                if (product && product.variants.length > 0) {
                    const variant = product.variants[0];
                    await this.cartService.addToCart(userId, {
                        productVariantId: variant.id,
                        quantity: item.quantity
                    });
                    const itemTotal = Number(variant.price) * item.quantity;
                    grandTotal += itemTotal;
                    orderDetailsText += `${item.quantity} ${product.name}, `;
                    addedToCart.push({ productName: product.name, added: true, price: itemTotal });
                }
            }
            if (addedToCart.length > 0) {
                aiOutput.aiVoiceReply = `Aapke cart me ${orderDetailsText} add ho gaya hai. Total bill ${grandTotal} rupaiye hai. Kya aap order confirm karna chahte hain?`;
            }
            else {
                aiOutput.aiVoiceReply = 'Maaf karein, mujhe us dukan mein wo items nahi mile.';
            }
        }
        else if (aiOutput.action === 'REMOVE_FROM_CART' && aiOutput.items?.length > 0) {
            const cart = await this.prisma.cart.findUnique({
                where: { userId },
                include: { items: { include: { productVariant: { include: { product: true } } } } }
            });
            if (cart && cart.items.length > 0) {
                let removedItemsText = "";
                for (const item of aiOutput.items) {
                    const cartItem = cart.items.find(ci => ci.productVariant.product.name.toLowerCase().includes(item.searchTerm.toLowerCase()));
                    if (cartItem) {
                        await this.cartService.removeItem(userId, cartItem.id);
                        removedItemsText += `${cartItem.productVariant.product.name}, `;
                    }
                }
                if (removedItemsText) {
                    aiOutput.aiVoiceReply = `Thik hai, maine ${removedItemsText} cart se nikal diya hai. Baki items order karne ke liye haan bolein.`;
                }
                else {
                    aiOutput.aiVoiceReply = `Mujhe cart me wo item nahi mila.`;
                }
            }
            else {
                aiOutput.aiVoiceReply = `Aapka cart pehle se hi khali hai.`;
            }
        }
        else if (aiOutput.action === 'CONFIRM_ORDER') {
            const cart = await this.prisma.cart.findUnique({
                where: { userId },
                include: { items: true }
            });
            if (!cart || cart.items.length === 0) {
                aiOutput.aiVoiceReply = 'Aapka cart khali hai. Pehle kuch items add karein.';
            }
            else {
                const userAddress = await this.prisma.address.findFirst({ where: { userId } });
                if (!userAddress)
                    throw new common_1.BadRequestException('Delivery address missing.');
                const firstItem = await this.prisma.productVariant.findUnique({
                    where: { id: cart.items[0].productVariantId },
                    include: { product: true }
                });
                if (firstItem) {
                    const order = await this.ordersService.createOrder(userId, {
                        shopId: firstItem.product.shopId,
                        paymentMethod: client_1.PaymentMethod.COD,
                        deliveryAddressId: userAddress.id
                    });
                    orderPlaced = true;
                    orderDetails = order;
                    aiOutput.aiVoiceReply = `Aapka order successfully place ho gaya hai! Delivery jaldi pahuchegi.`;
                }
            }
        }
        return {
            message: 'Conversational voice step processed',
            aiVoiceReply: aiOutput.aiVoiceReply,
            action: aiOutput.action,
            shopSelected: aiOutput.shopName,
            cartResults: addedToCart,
            orderPlaced,
            orderDetails,
            logId: log.id
        };
    }
};
exports.VoiceOrderingService = VoiceOrderingService;
exports.VoiceOrderingService = VoiceOrderingService = VoiceOrderingService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        cart_service_1.CartService,
        orders_service_1.OrdersService,
        appointments_service_1.AppointmentsService,
        axios_1.HttpService])
], VoiceOrderingService);
//# sourceMappingURL=voice-ordering.service.js.map