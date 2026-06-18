"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SettlementModule = void 0;
const common_1 = require("@nestjs/common");
const settlement_service_1 = require("./settlement.service");
const settlement_automation_service_1 = require("./settlement-automation.service");
const settlement_controller_1 = require("./settlement.controller");
const settlement_automation_controller_1 = require("./settlement-automation.controller");
const prisma_module_1 = require("../prisma/prisma.module");
const notifications_module_1 = require("../notifications/notifications.module");
let SettlementModule = class SettlementModule {
};
exports.SettlementModule = SettlementModule;
exports.SettlementModule = SettlementModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule, notifications_module_1.NotificationsModule],
        providers: [settlement_service_1.SettlementService, settlement_automation_service_1.SettlementAutomationService],
        controllers: [settlement_controller_1.SettlementController, settlement_automation_controller_1.SettlementAutomationController],
        exports: [settlement_service_1.SettlementService, settlement_automation_service_1.SettlementAutomationService],
    })
], SettlementModule);
//# sourceMappingURL=settlement.module.js.map