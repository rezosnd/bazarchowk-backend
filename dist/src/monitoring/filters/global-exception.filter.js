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
var GlobalExceptionFilter_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.GlobalExceptionFilter = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
const Sentry = __importStar(require("@sentry/node"));
let GlobalExceptionFilter = GlobalExceptionFilter_1 = class GlobalExceptionFilter {
    prisma;
    logger = new common_1.Logger(GlobalExceptionFilter_1.name);
    constructor(prisma) {
        this.prisma = prisma;
    }
    async catch(exception, host) {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse();
        const request = ctx.getRequest();
        let status = common_1.HttpStatus.INTERNAL_SERVER_ERROR;
        let message = 'Internal Server Error';
        let stackTrace = null;
        if (exception instanceof common_1.HttpException) {
            status = exception.getStatus();
            const responseBody = exception.getResponse();
            message = typeof responseBody === 'string' ? responseBody : responseBody.message || JSON.stringify(responseBody);
        }
        else if (exception instanceof Error) {
            message = exception.message;
            stackTrace = exception.stack;
        }
        const errorContext = {
            statusCode: status,
            path: request.url,
            method: request.method,
            userId: request.user?.userId || null,
            ipAddress: request.ip,
            timestamp: new Date().toISOString(),
        };
        this.logger.error(`[${errorContext.method}] ${errorContext.path} - ${status} - ${message}`, stackTrace);
        try {
            this.prisma.systemErrorLog.create({
                data: {
                    statusCode: status,
                    message: typeof message === 'string' ? message : JSON.stringify(message),
                    path: errorContext.path,
                    method: errorContext.method,
                    stackTrace: stackTrace,
                    userId: errorContext.userId,
                    ipAddress: errorContext.ipAddress,
                }
            }).catch((dbErr) => this.logger.error('Failed to write error to DB', dbErr));
        }
        catch (e) {
        }
        if (process.env.SENTRY_DSN) {
            Sentry.withScope((scope) => {
                scope.setTag('path', errorContext.path);
                scope.setTag('method', errorContext.method);
                scope.setExtra('userId', errorContext.userId);
                Sentry.captureException(exception);
            });
        }
        response.status(status).json({
            success: false,
            statusCode: status,
            message,
            timestamp: errorContext.timestamp,
            path: errorContext.path,
        });
    }
};
exports.GlobalExceptionFilter = GlobalExceptionFilter;
exports.GlobalExceptionFilter = GlobalExceptionFilter = GlobalExceptionFilter_1 = __decorate([
    (0, common_1.Catch)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], GlobalExceptionFilter);
//# sourceMappingURL=global-exception.filter.js.map