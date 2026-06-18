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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var CommunicationGateway_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CommunicationGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const common_1 = require("@nestjs/common");
const communication_service_1 = require("./communication.service");
const communication_dto_1 = require("./dto/communication.dto");
let CommunicationGateway = CommunicationGateway_1 = class CommunicationGateway {
    communicationService;
    server;
    logger = new common_1.Logger(CommunicationGateway_1.name);
    activeUsers = new Map();
    constructor(communicationService) {
        this.communicationService = communicationService;
    }
    handleConnection(client) {
        const userId = client.handshake.query.userId;
        if (userId) {
            if (!this.activeUsers.has(userId)) {
                this.activeUsers.set(userId, new Set());
            }
            this.activeUsers.get(userId).add(client.id);
            this.logger.log(`User ${userId} connected to chat (Socket: ${client.id})`);
        }
        else {
            client.disconnect();
        }
    }
    handleDisconnect(client) {
        const userId = client.handshake.query.userId;
        if (userId && this.activeUsers.has(userId)) {
            this.activeUsers.get(userId).delete(client.id);
            if (this.activeUsers.get(userId).size === 0) {
                this.activeUsers.delete(userId);
            }
            this.logger.log(`User ${userId} disconnected from chat`);
        }
    }
    handleJoinConversation(client, conversationId) {
        client.join(`conversation_${conversationId}`);
        this.logger.log(`Socket ${client.id} joined conversation ${conversationId}`);
        return { status: 'joined', conversationId };
    }
    handleLeaveConversation(client, conversationId) {
        client.leave(`conversation_${conversationId}`);
        return { status: 'left', conversationId };
    }
    async handleSendMessage(client, payload) {
        const userId = client.handshake.query.userId;
        if (!userId)
            return { error: 'Unauthorized' };
        try {
            const message = await this.communicationService.saveMessage(userId, payload);
            this.server.to(`conversation_${payload.conversationId}`).emit('newMessage', message);
            return { status: 'sent', message };
        }
        catch (error) {
            this.logger.error(`Error sending message: ${error.message}`);
            return { error: error.message };
        }
    }
    handleTyping(client, conversationId) {
        const userId = client.handshake.query.userId;
        client.to(`conversation_${conversationId}`).emit('userTyping', { userId, conversationId });
    }
};
exports.CommunicationGateway = CommunicationGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], CommunicationGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('joinConversation'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)('conversationId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, String]),
    __metadata("design:returntype", void 0)
], CommunicationGateway.prototype, "handleJoinConversation", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('leaveConversation'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)('conversationId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, String]),
    __metadata("design:returntype", void 0)
], CommunicationGateway.prototype, "handleLeaveConversation", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('sendMessage'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket,
        communication_dto_1.SendMessageDto]),
    __metadata("design:returntype", Promise)
], CommunicationGateway.prototype, "handleSendMessage", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('typing'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)('conversationId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, String]),
    __metadata("design:returntype", void 0)
], CommunicationGateway.prototype, "handleTyping", null);
exports.CommunicationGateway = CommunicationGateway = CommunicationGateway_1 = __decorate([
    (0, websockets_1.WebSocketGateway)({ cors: { origin: '*' }, namespace: '/chat' }),
    __metadata("design:paramtypes", [communication_service_1.CommunicationService])
], CommunicationGateway);
//# sourceMappingURL=communication.gateway.js.map