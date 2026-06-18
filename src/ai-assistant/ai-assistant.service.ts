import { Injectable, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AiAssistantService {
  constructor(private readonly prisma: PrismaService) {}

  async processSupportMessage(userId: string, ticketId: string, messageContent: string) {
    const ticket = await this.prisma.supportTicket.findUnique({
      where: { id: ticketId },
      include: { messages: { orderBy: { createdAt: 'asc' } } }
    });

    if (!ticket || ticket.userId !== userId) throw new BadRequestException('Invalid ticket');

    // Save user message
    await this.prisma.supportMessage.create({
      data: {
        ticketId,
        senderId: userId,
        senderType: 'USER',
        content: messageContent
      }
    });

    // Build chat history for AI context
    const chatHistory = ticket.messages.map(m => ({
      role: m.senderType === 'AI' ? 'assistant' : 'user',
      content: m.content
    }));

    chatHistory.push({ role: 'user', content: messageContent });

    // AI API CALL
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
    } catch (error) {
      console.error('AI Support Error:', error);
    }

    // Save AI response
    const aiMessage = await this.prisma.supportMessage.create({
      data: {
        ticketId,
        senderType: 'AI',
        content: aiResponseText
      }
    });

    return aiMessage;
  }

  async createTicket(userId: string, subject: string, category: string, initialMessage: string) {
    const ticket = await this.prisma.supportTicket.create({
      data: {
        userId,
        subject,
        category,
      }
    });

    return this.processSupportMessage(userId, ticket.id, initialMessage);
  }
}
