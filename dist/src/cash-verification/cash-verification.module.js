"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CashVerificationModule = void 0;
const common_1 = require("@nestjs/common");
const cash_verification_service_1 = require("./cash-verification.service");
const cash_verification_controller_1 = require("./cash-verification.controller");
const prisma_module_1 = require("../prisma/prisma.module");
const notifications_module_1 = require("../notifications/notifications.module");
const finance_module_1 = require("../finance/finance.module");
let CashVerificationModule = class CashVerificationModule {
};
exports.CashVerificationModule = CashVerificationModule;
exports.CashVerificationModule = CashVerificationModule = __decorate([
    (0, common_1.Module)({
        imports: [prisma_module_1.PrismaModule, notifications_module_1.NotificationsModule, finance_module_1.FinanceModule],
        controllers: [cash_verification_controller_1.CashVerificationController],
        providers: [cash_verification_service_1.CashVerificationService],
        exports: [cash_verification_service_1.CashVerificationService],
    })
], CashVerificationModule);
//# sourceMappingURL=cash-verification.module.js.map