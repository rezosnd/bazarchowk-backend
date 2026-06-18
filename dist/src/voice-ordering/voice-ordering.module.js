"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VoiceOrderingModule = void 0;
const common_1 = require("@nestjs/common");
const voice_ordering_service_1 = require("./voice-ordering.service");
const voice_ordering_controller_1 = require("./voice-ordering.controller");
const prisma_module_1 = require("../prisma/prisma.module");
const cart_module_1 = require("../cart/cart.module");
const orders_module_1 = require("../orders/orders.module");
const appointments_module_1 = require("../appointments/appointments.module");
const axios_1 = require("@nestjs/axios");
let VoiceOrderingModule = class VoiceOrderingModule {
};
exports.VoiceOrderingModule = VoiceOrderingModule;
exports.VoiceOrderingModule = VoiceOrderingModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule, cart_module_1.CartModule, orders_module_1.OrdersModule, appointments_module_1.AppointmentsModule, axios_1.HttpModule],
        controllers: [voice_ordering_controller_1.VoiceOrderingController],
        providers: [voice_ordering_service_1.VoiceOrderingService],
    })
], VoiceOrderingModule);
//# sourceMappingURL=voice-ordering.module.js.map