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
var CleanupProcessor_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.CleanupProcessor = void 0;
const bullmq_1 = require("@nestjs/bullmq");
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let CleanupProcessor = CleanupProcessor_1 = class CleanupProcessor extends bullmq_1.WorkerHost {
    prisma;
    logger = new common_1.Logger(CleanupProcessor_1.name);
    constructor(prisma) {
        super();
        this.prisma = prisma;
    }
    async process(job) {
        this.logger.log(`Starting scheduled cleanup job: ${job.name} (ID: ${job.id})`);
        try {
            const sevenDaysAgo = new Date();
            sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
            const deletedCarts = await this.prisma.cartItem.deleteMany({
                where: { createdAt: { lt: sevenDaysAgo } }
            });
            this.logger.log(`Cleaned up ${deletedCarts.count} abandoned cart items.`);
        }
        catch (error) {
            this.logger.error(`Cleanup job failed:`, error);
            throw error;
        }
        this.logger.log(`Finished scheduled cleanup job.`);
    }
};
exports.CleanupProcessor = CleanupProcessor;
exports.CleanupProcessor = CleanupProcessor = CleanupProcessor_1 = __decorate([
    (0, bullmq_1.Processor)('cleanup-queue'),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CleanupProcessor);
//# sourceMappingURL=cleanup.processor.js.map