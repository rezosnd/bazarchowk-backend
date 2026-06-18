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
Object.defineProperty(exports, "__esModule", { value: true });
exports.SupportController = void 0;
const common_1 = require("@nestjs/common");
const support_service_1 = require("./support.service");
const support_dto_1 = require("./dto/support.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const swagger_1 = require("@nestjs/swagger");
let SupportController = class SupportController {
    supportService;
    constructor(supportService) {
        this.supportService = supportService;
    }
    createTicket(req, dto) {
        return this.supportService.createTicket(req.user.userId, dto);
    }
    getUserTickets(req) {
        return this.supportService.getUserTickets(req.user.userId);
    }
    getTicketDetails(req, ticketId) {
        return this.supportService.getTicketDetails(req.user.userId, ticketId, false);
    }
    addMessage(req, ticketId, dto) {
        return this.supportService.addMessage(req.user.userId, ticketId, dto, 'USER');
    }
    getAllTickets(status) {
        return this.supportService.getAllTicketsForAdmin(status);
    }
    getAdminTicketDetails(req, ticketId) {
        return this.supportService.getTicketDetails(req.user.userId, ticketId, true);
    }
    addAdminMessage(req, ticketId, dto) {
        return this.supportService.addMessage(req.user.userId, ticketId, dto, 'ADMIN');
    }
    updateTicketStatus(ticketId, dto) {
        return this.supportService.updateTicketStatus(ticketId, dto);
    }
};
exports.SupportController = SupportController;
__decorate([
    (0, common_1.Post)('tickets'),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new support ticket (Customer/Shop)' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, support_dto_1.CreateTicketDto]),
    __metadata("design:returntype", void 0)
], SupportController.prototype, "createTicket", null);
__decorate([
    (0, common_1.Get)('tickets'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all tickets for the logged-in user' }),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], SupportController.prototype, "getUserTickets", null);
__decorate([
    (0, common_1.Get)('tickets/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get full ticket details and chat history' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], SupportController.prototype, "getTicketDetails", null);
__decorate([
    (0, common_1.Post)('tickets/:id/messages'),
    (0, swagger_1.ApiOperation)({ summary: 'Reply to a ticket' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, support_dto_1.AddMessageDto]),
    __metadata("design:returntype", void 0)
], SupportController.prototype, "addMessage", null);
__decorate([
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN', 'SUPER_ADMIN', 'SUPPORT_AGENT'),
    (0, common_1.Get)('admin/tickets'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all tickets (Admin)' }),
    __param(0, (0, common_1.Query)('status')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], SupportController.prototype, "getAllTickets", null);
__decorate([
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN', 'SUPER_ADMIN', 'SUPPORT_AGENT'),
    (0, common_1.Get)('admin/tickets/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get full ticket details (Admin)' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String]),
    __metadata("design:returntype", void 0)
], SupportController.prototype, "getAdminTicketDetails", null);
__decorate([
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN', 'SUPER_ADMIN', 'SUPPORT_AGENT'),
    (0, common_1.Post)('admin/tickets/:id/messages'),
    (0, swagger_1.ApiOperation)({ summary: 'Reply to a ticket as Support Agent' }),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Param)('id')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, support_dto_1.AddMessageDto]),
    __metadata("design:returntype", void 0)
], SupportController.prototype, "addAdminMessage", null);
__decorate([
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN', 'SUPER_ADMIN', 'SUPPORT_AGENT'),
    (0, common_1.Patch)('admin/tickets/:id/status'),
    (0, swagger_1.ApiOperation)({ summary: 'Update ticket resolution status' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, support_dto_1.UpdateTicketStatusDto]),
    __metadata("design:returntype", void 0)
], SupportController.prototype, "updateTicketStatus", null);
exports.SupportController = SupportController = __decorate([
    (0, swagger_1.ApiTags)('Support & Ticketing'),
    (0, common_1.Controller)('support'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [support_service_1.SupportService])
], SupportController);
//# sourceMappingURL=support.controller.js.map