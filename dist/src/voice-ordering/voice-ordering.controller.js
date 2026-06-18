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
exports.VoiceOrderingController = void 0;
const common_1 = require("@nestjs/common");
const voice_ordering_service_1 = require("./voice-ordering.service");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const current_user_decorator_1 = require("../auth/decorators/current-user.decorator");
const swagger_1 = require("@nestjs/swagger");
const voice_ordering_dto_1 = require("./dto/voice-ordering.dto");
let VoiceOrderingController = class VoiceOrderingController {
    voiceService;
    constructor(voiceService) {
        this.voiceService = voiceService;
    }
    processVoiceOrder(dto, user) {
        return this.voiceService.processConversationalVoiceOrder(user.id, dto.transcript, dto.sessionId, dto.language, dto.audioUrl);
    }
};
exports.VoiceOrderingController = VoiceOrderingController;
__decorate([
    (0, common_1.Post)('process'),
    (0, swagger_1.ApiOperation)({ summary: 'Conversational Voice Ordering AI via GPT-4' }),
    (0, swagger_1.ApiBody)({ type: voice_ordering_dto_1.ProcessVoiceOrderDto }),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, current_user_decorator_1.CurrentUser)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [voice_ordering_dto_1.ProcessVoiceOrderDto, Object]),
    __metadata("design:returntype", void 0)
], VoiceOrderingController.prototype, "processVoiceOrder", null);
exports.VoiceOrderingController = VoiceOrderingController = __decorate([
    (0, swagger_1.ApiTags)('Voice Ordering (AI) (Module 15)'),
    (0, common_1.Controller)('voice-ordering'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiBearerAuth)(),
    __metadata("design:paramtypes", [voice_ordering_service_1.VoiceOrderingService])
], VoiceOrderingController);
//# sourceMappingURL=voice-ordering.controller.js.map