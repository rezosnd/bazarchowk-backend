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
exports.ShopsController = void 0;
const common_1 = require("@nestjs/common");
const shops_service_1 = require("./shops.service");
const create_shop_dto_1 = require("./dto/create-shop.dto");
const update_shop_dto_1 = require("./dto/update-shop.dto");
const create_shop_timing_dto_1 = require("./dto/create-shop-timing.dto");
const create_shop_document_dto_1 = require("./dto/create-shop-document.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
const swagger_1 = require("@nestjs/swagger");
let ShopsController = class ShopsController {
    shopsService;
    constructor(shopsService) {
        this.shopsService = shopsService;
    }
    create(dto, user) {
        return this.shopsService.create(user.id, dto);
    }
    findAll() {
        return this.shopsService.findAll();
    }
    findOne(id) {
        return this.shopsService.findOne(id);
    }
    update(id, dto, user) {
        const isAdmin = user.role?.name === 'ADMIN' || user.role?.name === 'SUPER_ADMIN';
        return this.shopsService.update(id, user.id, dto, isAdmin);
    }
    verifyShop(id, isVerified, user) {
        return this.shopsService.verifyShop(id, user.id, isVerified);
    }
    getTimings(id) {
        return this.shopsService.getTimings(id);
    }
    upsertTiming(id, dto, user) {
        return this.shopsService.upsertTiming(id, user.id, dto);
    }
    bulkUpsertTimings(id, dto, user) {
        return this.shopsService.bulkUpsertTimings(id, user.id, dto);
    }
    getHolidays(id) {
        return this.shopsService.getHolidays(id);
    }
    addHoliday(id, dto, user) {
        return this.shopsService.addHoliday(id, user.id, dto);
    }
    removeHoliday(shopId, holidayId, user) {
        return this.shopsService.removeHoliday(shopId, user.id, holidayId);
    }
    addDocument(id, docDto, user) {
        return this.shopsService.addDocument(id, user.id, docDto);
    }
    verifyDocument(documentId, isVerified) {
        return this.shopsService.verifyDocument(documentId, isVerified);
    }
};
exports.ShopsController = ShopsController;
__decorate([
    (0, common_1.Post)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Partner: Register a new shop' }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_shop_dto_1.CreateShopDto, Object]),
    __metadata("design:returntype", void 0)
], ShopsController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Public: List all shops' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ShopsController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, swagger_1.ApiOperation)({
        summary: 'Public: Get a shop — includes real-time status (OPEN/CLOSED + reason)',
        description: 'Returns status: { isOpen, label, reason } computed for current IST time. Shows "Holiday: Diwali" if partner marked that date closed.',
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ShopsController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':id'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Partner: Update shop profile (name, description, logo etc.)' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_shop_dto_1.UpdateShopDto, Object]),
    __metadata("design:returntype", void 0)
], ShopsController.prototype, "update", null);
__decorate([
    (0, common_1.Patch)(':id/verify'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN', 'SUPER_ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Admin: Verify or unverify a shop' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('isVerified')),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Boolean, Object]),
    __metadata("design:returntype", void 0)
], ShopsController.prototype, "verifyShop", null);
__decorate([
    (0, common_1.Get)(':id/timings'),
    (0, swagger_1.ApiOperation)({ summary: 'Public: Get weekly schedule for a shop (partner sets these)' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ShopsController.prototype, "getTimings", null);
__decorate([
    (0, common_1.Post)(':id/timings'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Partner: Set/update a single day timing',
        description: 'Use dayOfWeek 0-6 (0=Sunday). Set isClosed:true to mark the whole day as closed.',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_shop_timing_dto_1.CreateShopTimingDto, Object]),
    __metadata("design:returntype", void 0)
], ShopsController.prototype, "upsertTiming", null);
__decorate([
    (0, common_1.Post)(':id/timings/bulk'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Partner: Set all 7 days schedule in one call (recommended for initial setup)',
        description: 'Send an array of up to 7 day timings. The app shows a weekly schedule grid to the partner.',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_shop_timing_dto_1.BulkUpdateTimingsDto, Object]),
    __metadata("design:returntype", void 0)
], ShopsController.prototype, "bulkUpsertTimings", null);
__decorate([
    (0, common_1.Get)(':id/holidays'),
    (0, swagger_1.ApiOperation)({ summary: 'Public: Get upcoming holidays/closure dates for a shop' }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", void 0)
], ShopsController.prototype, "getHolidays", null);
__decorate([
    (0, common_1.Post)(':id/holidays'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({
        summary: 'Partner: Mark a specific date as closed (holiday, sick day, renovation, etc.)',
        description: 'Customers searching on that date will see "Closed: Diwali" instead of booking options. Cannot set past dates.',
    }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_shop_timing_dto_1.CreateShopHolidayDto, Object]),
    __metadata("design:returntype", void 0)
], ShopsController.prototype, "addHoliday", null);
__decorate([
    (0, common_1.Delete)(':shopId/holidays/:holidayId'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Partner: Remove a holiday (shop will be open again on that date)' }),
    __param(0, (0, common_1.Param)('shopId')),
    __param(1, (0, common_1.Param)('holidayId')),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, Object]),
    __metadata("design:returntype", void 0)
], ShopsController.prototype, "removeHoliday", null);
__decorate([
    (0, common_1.Post)(':id/documents'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Partner: Upload a shop document (FSSAI, GST, etc.)' }),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, create_shop_document_dto_1.CreateShopDocumentDto, Object]),
    __metadata("design:returntype", void 0)
], ShopsController.prototype, "addDocument", null);
__decorate([
    (0, common_1.Patch)('documents/:documentId/verify'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    (0, roles_decorator_1.Roles)('ADMIN', 'SUPER_ADMIN'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, swagger_1.ApiOperation)({ summary: 'Admin: Verify a shop document' }),
    __param(0, (0, common_1.Param)('documentId')),
    __param(1, (0, common_1.Body)('isVerified')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Boolean]),
    __metadata("design:returntype", void 0)
], ShopsController.prototype, "verifyDocument", null);
exports.ShopsController = ShopsController = __decorate([
    (0, swagger_1.ApiTags)('Shops'),
    (0, common_1.Controller)('shops'),
    __metadata("design:paramtypes", [shops_service_1.ShopsService])
], ShopsController);
//# sourceMappingURL=shops.controller.js.map