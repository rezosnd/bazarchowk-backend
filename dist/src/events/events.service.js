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
var EventsService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventsService = void 0;
const common_1 = require("@nestjs/common");
const event_emitter_1 = require("@nestjs/event-emitter");
const prisma_service_1 = require("../prisma/prisma.service");
let EventsService = EventsService_1 = class EventsService {
    eventEmitter;
    prisma;
    logger = new common_1.Logger(EventsService_1.name);
    constructor(eventEmitter, prisma) {
        this.eventEmitter = eventEmitter;
        this.prisma = prisma;
    }
    async publish(eventName, payload, correlationId) {
        this.logger.log(`[Event Bus] Publishing: ${eventName}`);
        this.eventEmitter.emit(eventName, payload);
        try {
            await this.prisma.systemEvent.create({
                data: {
                    eventName,
                    payload: JSON.stringify(payload),
                    correlationId
                }
            });
        }
        catch (error) {
            this.logger.error(`[Event Bus] Failed to persist event to DB: ${eventName}`, error);
        }
    }
    async publishOrderCreated(payload) {
        return this.publish('order.created', payload);
    }
    async publishPaymentSuccess(payload) {
        return this.publish('payment.success', payload);
    }
    async publishAppointmentScheduled(payload) {
        return this.publish('appointment.scheduled', payload);
    }
};
exports.EventsService = EventsService;
exports.EventsService = EventsService = EventsService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [event_emitter_1.EventEmitter2,
        prisma_service_1.PrismaService])
], EventsService);
//# sourceMappingURL=events.service.js.map