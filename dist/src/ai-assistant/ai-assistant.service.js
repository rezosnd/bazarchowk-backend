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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AiAssistantService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let AiAssistantService = class AiAssistantService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async processSupportMessage(userId, ticketId, messageContent) {
        const ticket = await this.prisma.supportTicket.findUnique({
            where: { id: ticketId },
            include: { messages: { orderBy: { createdAt: 'asc' } } }
        });
        if (!ticket || ticket.userId !== userId)
            throw new common_1.BadRequestException('Invalid ticket');
        await this.prisma.supportMessage.create({
            data: {
                ticketId,
                senderId: userId,
                senderType: 'USER',
                content: messageContent
            }
        });
        const chatHistory = ticket.messages.map(m => ({
            role: m.senderType === 'AI' ? 'assistant' : 'user',
            content: m.content
        }));
        chatHistory.push({ role: 'user', content: messageContent });
        let aiResponseText = 'I am currently experiencing technical difficulties. Please wait for a human agent.';
        try {
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer \${process.env.OPENAI_API_KEY}`
                },
                body: JSON.stringify({
                    model: "gpt-4",
                    messages: [
                        {
                            role: "system",
                            content: "You are the official Customer Support AI for BazarChowk, a hyper-local delivery super app in India. Be helpful, polite, and clear. If you cannot resolve an issue (like refund processing), assure the user that a human agent will take over soon."
                        },
                        ...chatHistory
                    ]
                })
            });
            if (response.ok) {
                const data = await response.json();
                aiResponseText = data.choices[0].message.content.trim();
            }
        }
        catch (error) {
            console.error('AI Support Error:', error);
        }
        const aiMessage = await this.prisma.supportMessage.create({
            data: {
                ticketId,
                senderType: 'AI',
                content: aiResponseText
            }
        });
        return aiMessage;
    }
    async createTicket(userId, subject, category, initialMessage) {
        const ticket = await this.prisma.supportTicket.create({
            data: {
                userId,
                subject,
                category,
            }
        });
        return this.processSupportMessage(userId, ticket.id, initialMessage);
    }
};
exports.AiAssistantService = AiAssistantService;
exports.AiAssistantService = AiAssistantService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], AiAssistantService);
//# sourceMappingURL=ai-assistant.service.js.map