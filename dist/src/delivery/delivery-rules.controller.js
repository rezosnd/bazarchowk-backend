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
exports.DeliveryRulesController = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const swagger_1 = require("@nestjs/swagger");
let DeliveryRulesController = class DeliveryRulesController {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getRules(marketId) {
        let rule = await this.prisma.deliveryRule.findUnique({ where: { marketId } });
        if (!rule) {
            rule = await this.prisma.deliveryRule.create({ data: { marketId } });
        }
        return rule;
    }
    async updateRules(marketId, data) {
        return this.prisma.deliveryRule.upsert({
            where: { marketId },
            update: data,
            create: { marketId, ...data }
        });
    }
};
exports.DeliveryRulesController = DeliveryRulesController;
__decorate([
    (0, common_1.Get)(':marketId'),
    (0, swagger_1.ApiOperation)({ summary: 'Get delivery rules (Radius & Fees) for a market' }),
    __param(0, (0, common_1.Param)('marketId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DeliveryRulesController.prototype, "getRules", null);
__decorate([
    (0, common_1.Patch)(':marketId'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Admin updates the delivery fee and radius' }),
    __param(0, (0, common_1.Param)('marketId')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Object]),
    __metadata("design:returntype", Promise)
], DeliveryRulesController.prototype, "updateRules", null);
exports.DeliveryRulesController = DeliveryRulesController = __decorate([
    (0, swagger_1.ApiTags)('Delivery Rules (Admin)'),
    (0, common_1.Controller)('delivery-rules'),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], DeliveryRulesController);
//# sourceMappingURL=delivery-rules.controller.js.map