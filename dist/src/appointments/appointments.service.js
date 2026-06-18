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
var AppointmentsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppointmentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
const shops_service_1 = require("../shops/shops.service");
const client_1 = require("@prisma/client");
let AppointmentsService = AppointmentsService_1 = class AppointmentsService {
    prisma;
    notifications;
    shopsService;
    logger = new common_1.Logger(AppointmentsService_1.name);
    constructor(prisma, notifications, shopsService) {
        this.prisma = prisma;
        this.notifications = notifications;
        this.shopsService = shopsService;
    }
    async createTimeSlot(providerId, dto) {
        const provider = await this.prisma.provider.findUnique({ where: { id: providerId } });
        if (!provider)
            throw new common_1.NotFoundException('Provider not found');
        return this.prisma.timeSlot.create({
            data: {
                providerId,
                startTime: new Date(dto.startTime),
                endTime: new Date(dto.endTime),
                maxCapacity: dto.maxCapacity,
                currentBookings: 0,
                isBooked: false,
            },
        });
    }
    async updateSlotCapacity(slotId, providerId, dto) {
        const slot = await this.prisma.timeSlot.findUnique({ where: { id: slotId } });
        if (!slot)
            throw new common_1.NotFoundException('Time slot not found');
        if (slot.providerId !== providerId)
            throw new common_1.BadRequestException('This slot does not belong to you');
        if (dto.maxCapacity < slot.currentBookings) {
            throw new common_1.BadRequestException(`Cannot set capacity to ${dto.maxCapacity} — slot already has ${slot.currentBookings} active bookings`);
        }
        const isFull = slot.currentBookings >= dto.maxCapacity;
        return this.prisma.timeSlot.update({
            where: { id: slotId },
            data: { maxCapacity: dto.maxCapacity, isBooked: isFull },
        });
    }
    async getProviderSlots(providerId) {
        const slots = await this.prisma.timeSlot.findMany({
            where: { providerId },
            include: { _count: { select: { appointments: true } } },
            orderBy: { startTime: 'asc' },
        });
        return slots.map(slot => ({
            id: slot.id,
            startTime: slot.startTime,
            endTime: slot.endTime,
            maxCapacity: slot.maxCapacity,
            currentBookings: slot.currentBookings,
            availableSpots: slot.maxCapacity - slot.currentBookings,
            isFull: slot.isBooked,
        }));
    }
    async bookAppointment(customerId, dto) {
        return this.prisma.$transaction(async (tx) => {
            const timeSlot = await tx.timeSlot.findUnique({
                where: { id: dto.timeSlotId },
                include: { provider: { include: { shop: true } } }
            });
            if (!timeSlot)
                throw new common_1.NotFoundException('Time slot not found');
            if (timeSlot.providerId !== dto.providerId)
                throw new common_1.BadRequestException('Time slot does not belong to provider');
            const slotDate = new Date(timeSlot.startTime);
            const shopOpenStatus = await this.shopsService.isShopOpenOnDate(timeSlot.provider.shopId, slotDate);
            if (!shopOpenStatus.isOpen) {
                throw new common_1.BadRequestException(shopOpenStatus.reason || 'Shop is closed on this date. No appointments can be made.');
            }
            if (timeSlot.currentBookings >= timeSlot.maxCapacity) {
                throw new common_1.BadRequestException(`This slot is full (${timeSlot.currentBookings}/${timeSlot.maxCapacity} booked). Please choose another slot.`);
            }
            const duplicate = await tx.appointment.findFirst({
                where: { customerId, timeSlotId: dto.timeSlotId, status: { notIn: ['CANCELLED'] } },
            });
            if (duplicate)
                throw new common_1.BadRequestException('You have already booked this time slot');
            const serviceOffering = await tx.serviceOffering.findUnique({
                where: { id: dto.serviceOfferingId }
            });
            if (!serviceOffering)
                throw new common_1.NotFoundException('Service not found');
            if (serviceOffering.shopId !== timeSlot.provider.shopId) {
                throw new common_1.BadRequestException('Service and Provider do not belong to the same shop');
            }
            const newBookings = timeSlot.currentBookings + 1;
            const isFull = newBookings >= timeSlot.maxCapacity;
            await tx.timeSlot.update({
                where: { id: timeSlot.id },
                data: {
                    currentBookings: newBookings,
                    isBooked: isFull,
                }
            });
            const appointment = await tx.appointment.create({
                data: {
                    customerId,
                    serviceOfferingId: dto.serviceOfferingId,
                    providerId: dto.providerId,
                    timeSlotId: dto.timeSlotId,
                    status: client_1.AppointmentStatus.CONFIRMED,
                    notes: dto.notes,
                },
                include: {
                    provider: { include: { shop: true } },
                    serviceOffering: true,
                    timeSlot: true,
                }
            });
            this.logger.log(`Slot ${dto.timeSlotId}: ${newBookings}/${timeSlot.maxCapacity} booked${isFull ? ' — NOW FULL' : ''}`);
            await this.notifications.sendInAppNotification(appointment.provider.shop.ownerId, 'New Appointment Booked', `New booking for ${serviceOffering.name}. Slot now ${newBookings}/${timeSlot.maxCapacity} full.`, 'SYSTEM');
            if (appointment.provider.userId) {
                await this.notifications.sendInAppNotification(appointment.provider.userId, 'New Appointment', `You have a new appointment for ${serviceOffering.name} at ${timeSlot.startTime.toLocaleTimeString()}.`, 'SYSTEM');
            }
            return {
                ...appointment,
                slotAvailability: {
                    booked: newBookings,
                    capacity: timeSlot.maxCapacity,
                    spotsLeft: timeSlot.maxCapacity - newBookings,
                    isFull,
                }
            };
        }, {
            isolationLevel: 'Serializable',
        });
    }
    async getCustomerAppointments(customerId) {
        return this.prisma.appointment.findMany({
            where: { customerId },
            include: {
                provider: true,
                serviceOffering: true,
                timeSlot: true,
            },
            orderBy: { createdAt: 'desc' }
        });
    }
    async cancelAppointment(appointmentId, customerId) {
        return this.prisma.$transaction(async (tx) => {
            const appointment = await tx.appointment.findUnique({ where: { id: appointmentId } });
            if (!appointment)
                throw new common_1.NotFoundException('Appointment not found');
            if (appointment.customerId !== customerId)
                throw new common_1.BadRequestException('Not your appointment');
            if (appointment.status === client_1.AppointmentStatus.CANCELLED)
                throw new common_1.BadRequestException('Already cancelled');
            await tx.timeSlot.update({
                where: { id: appointment.timeSlotId },
                data: {
                    currentBookings: { decrement: 1 },
                    isBooked: false,
                }
            });
            return tx.appointment.update({
                where: { id: appointmentId },
                data: { status: client_1.AppointmentStatus.CANCELLED },
            });
        });
    }
};
exports.AppointmentsService = AppointmentsService;
exports.AppointmentsService = AppointmentsService = AppointmentsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        notifications_service_1.NotificationsService,
        shops_service_1.ShopsService])
], AppointmentsService);
//# sourceMappingURL=appointments.service.js.map