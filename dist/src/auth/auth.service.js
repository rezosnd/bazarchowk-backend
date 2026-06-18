"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const prisma_service_1 = require("../prisma/prisma.service");
const notifications_service_1 = require("../notifications/notifications.service");
const bcrypt = __importStar(require("bcrypt"));
let AuthService = class AuthService {
    prisma;
    jwtService;
    notificationsService;
    constructor(prisma, jwtService, notificationsService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
        this.notificationsService = notificationsService;
    }
    async register(registerDto) {
        const existingUser = await this.prisma.user.findUnique({
            where: { email: registerDto.email },
        });
        if (existingUser) {
            throw new common_1.ConflictException('Email already in use');
        }
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(registerDto.password, salt);
        let customerRole = await this.prisma.role.findUnique({ where: { name: 'CUSTOMER' } });
        if (!customerRole) {
            customerRole = await this.prisma.role.create({ data: { name: 'CUSTOMER' } });
        }
        const user = await this.prisma.user.create({
            data: {
                email: registerDto.email,
                passwordHash,
                firstName: registerDto.firstName,
                lastName: registerDto.lastName,
                roleId: customerRole.id,
            },
        });
        await this.notificationsService.sendInAppNotification(user.id, 'Welcome to BazarChowk!', `Hi ${user.firstName}, welcome to BazarChowk!`, 'SYSTEM');
        return this.generateTokens(user.id);
    }
    async login(loginDto) {
        const user = await this.prisma.user.findUnique({
            where: { email: loginDto.email },
        });
        if (!user || !user.passwordHash) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const isMatch = await bcrypt.compare(loginDto.password, user.passwordHash);
        if (!isMatch) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        return this.generateTokens(user.id);
    }
    async googleLogin(req) {
        if (!req.user) {
            throw new common_1.UnauthorizedException('No user from google');
        }
        const { email, firstName, lastName, avatarUrl, googleId } = req.user;
        let user = await this.prisma.user.findFirst({
            where: {
                OR: [
                    { googleId },
                    { email }
                ]
            }
        });
        if (!user) {
            let customerRole = await this.prisma.role.findUnique({ where: { name: 'CUSTOMER' } });
            if (!customerRole) {
                customerRole = await this.prisma.role.create({ data: { name: 'CUSTOMER' } });
            }
            user = await this.prisma.user.create({
                data: {
                    email,
                    googleId,
                    firstName,
                    lastName,
                    avatarUrl,
                    roleId: customerRole.id,
                }
            });
            await this.notificationsService.sendInAppNotification(user.id, 'Welcome to BazarChowk!', `Hi ${user.firstName}, welcome to BazarChowk!`, 'SYSTEM');
        }
        else if (!user.googleId) {
            user = await this.prisma.user.update({
                where: { id: user.id },
                data: { googleId }
            });
        }
        return this.generateTokens(user.id);
    }
    async guestLogin(deviceId) {
        let customerRole = await this.prisma.role.findUnique({ where: { name: 'CUSTOMER' } });
        if (!customerRole) {
            customerRole = await this.prisma.role.create({ data: { name: 'CUSTOMER' } });
        }
        const guestUser = await this.prisma.user.create({
            data: {
                isGuest: true,
                firstName: 'Guest',
                roleId: customerRole.id,
            },
        });
        return this.generateTokens(guestUser.id);
    }
    async refreshTokens(userId, refreshToken) {
        const session = await this.prisma.session.findUnique({
            where: { refreshToken },
        });
        if (!session || session.userId !== userId || session.expiresAt < new Date()) {
            throw new common_1.UnauthorizedException('Invalid or expired refresh token');
        }
        return this.generateTokens(userId);
    }
    async logout(userId, refreshToken) {
        await this.prisma.session.delete({
            where: { refreshToken },
        });
        return { message: 'Logged out successfully' };
    }
    async generateTokens(userId) {
        const accessToken = this.jwtService.sign({ sub: userId }, { expiresIn: '15m' });
        const refreshToken = this.jwtService.sign({ sub: userId }, { expiresIn: '7d' });
        const expiresAt = new Date();
        expiresAt.setDate(expiresAt.getDate() + 7);
        await this.prisma.session.create({
            data: {
                userId,
                refreshToken,
                expiresAt,
            },
        });
        return {
            accessToken,
            refreshToken,
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService,
        notifications_service_1.NotificationsService])
], AuthService);
//# sourceMappingURL=auth.service.js.map