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
exports.AppointmentsController = void 0;
const common_1 = require("@nestjs/common");
const appointments_service_1 = require("./appointments.service");
const create_appointment_dto_1 = require("./dto/create-appointment.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
const swagger_1 = require("@nestjs/swagger");
let AppointmentsController = class AppointmentsController {
    appointmentsService;
    constructor(appointmentsService) {
        this.appointmentsService = appointmentsService;
    }
    createSlot(dto, user) {
        return this.appointmentsService.createTimeSlot(user.providerId || user.id, dto);
    }
    getProviderSlots(providerId) {
        return this.appointmentsService.getProviderSlots(providerId);
    }
    updateSlotCapacity(slotId, dto, user) {
        return this.appointmentsService.updateSlotCapacity(slotId, user.providerId || user.id, dto);
    }
    create(dto, user) {
        return this.appointmentsService.bookAppointment(user.id, dto);
    }
    getMyAppointments(user) {
        return this.appointmentsService.getCustomerAppointments(user.id);
    }
    cancelAppointment(id, user) {
        return this.appointmentsService.cancelAppointment(id, user.id);
    }
};
exports.AppointmentsController = AppointmentsController;
__decorate([
    (0, common_1.Post)('slots/create'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SHOP_OWNER', 'ADMIN', 'SUPER_ADMIN'),
    (0, swagger_1.ApiOperation)({
        summary: 'Partner: Create a time slot with custom capacity',
        description: 'Set maxCapacity to 1 for exclusive 1-on-1. Set to 3 to allow 3 customers in the same slot (e.g., group classes, multi-chair salons).',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_appointment_dto_1.CreateTimeSlotDto, Object]),
    __metadata("design:returntype", void 0)
], AppointmentsController.prototype, "createSlot", null);
__decorate([
    (0, common_1.Get)('slots/provider/:providerId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all time slots for a provider with live availability' }),
    (0, swagger_1.ApiParam)({ name: 'providerId', description: 'Provider ID' }),
    __param(0, (0, common_1.Param)('providerId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], AppointmentsController.prototype, "getProviderSlots", null);
__decorate([
    (0, common_1.Patch)('slots/:slotId/capacity'),
    (0, common_1.UseGuards)(roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('SHOP_OWNER', 'ADMIN', 'SUPER_ADMIN'),
    (0, swagger_1.ApiOperation)({
        summary: 'Partner: Update the max customer capacity for an existing slot',
        description: 'Cannot reduce capacity below current active bookings.',
    }),
    (0, swagger_1.ApiParam)({ name: 'slotId', description: 'Time Slot ID' }),
    __param(0, (0, common_1.Param)('slotId')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_appointment_dto_1.UpdateSlotCapacityDto, Object]),
    __metadata("design:returntype", void 0)
], AppointmentsController.prototype, "updateSlotCapacity", null);
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Customer: Book an appointment',
        description: 'If partner set maxCapacity > 1, multiple customers can book same slot. System auto-checks availability.',
    }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_appointment_dto_1.CreateAppointmentDto, Object]),
    __metadata("design:returntype", void 0)
], AppointmentsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)('my-appointments'),
    (0, swagger_1.ApiOperation)({ summary: 'Customer: Get all my appointments' }),
    __param(0, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], AppointmentsController.prototype, "getMyAppointments", null);
__decorate([
    (0, common_1.Delete)(':id/cancel'),
    (0, swagger_1.ApiOperation)({ summary: 'Customer: Cancel an appointment (automatically frees up a slot)' }),
    (0, swagger_1.ApiParam)({ name: 'id', description: 'Appointment ID' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", void 0)
], AppointmentsController.prototype, "cancelAppointment", null);
exports.AppointmentsController = AppointmentsController = __decorate([
    (0, swagger_1.ApiTags)('Appointments'),
    (0, common_1.Controller)('appointments'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [appointments_service_1.AppointmentsService])
], AppointmentsController);
//# sourceMappingURL=appointments.controller.js.map