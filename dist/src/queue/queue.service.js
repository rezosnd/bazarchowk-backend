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
var QueueService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.QueueService = void 0;
const common_1 = require("@nestjs/common");
const bullmq_1 = require("@nestjs/bullmq");
const bullmq_2 = require("bullmq");
let QueueService = QueueService_1 = class QueueService {
    emailQueue;
    notificationQueue;
    analyticsQueue;
    cleanupQueue;
    logger = new common_1.Logger(QueueService_1.name);
    constructor(emailQueue, notificationQueue, analyticsQueue, cleanupQueue) {
        this.emailQueue = emailQueue;
        this.notificationQueue = notificationQueue;
        this.analyticsQueue = analyticsQueue;
        this.cleanupQueue = cleanupQueue;
    }
    async onModuleInit() {
        await this.cleanupQueue.add('daily-cleanup', {}, {
            repeat: { pattern: '0 3 * * *' },
            jobId: 'daily-cleanup-job'
        });
        this.logger.log('Scheduled nightly cleanup job');
    }
    async enqueueEmail(jobName, data) {
        this.logger.log(`Enqueuing Email Job: ${jobName}`);
        return this.emailQueue.add(jobName, data, {
            attempts: 3,
            backoff: { type: 'exponential', delay: 5000 },
        });
    }
    async enqueueNotification(jobName, data) {
        this.logger.log(`Enqueuing Notification Job: ${jobName}`);
        return this.notificationQueue.add(jobName, data, {
            attempts: 5,
            backoff: { type: 'exponential', delay: 1000 },
        });
    }
    async enqueueAnalytics(jobName, data) {
        this.logger.log(`Enqueuing Analytics Job: ${jobName}`);
        return this.analyticsQueue.add(jobName, data, {
            attempts: 2,
            removeOnComplete: true,
        });
    }
};
exports.QueueService = QueueService;
exports.QueueService = QueueService = QueueService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, bullmq_1.InjectQueue)('email-queue')),
    __param(1, (0, bullmq_1.InjectQueue)('notification-queue')),
    __param(2, (0, bullmq_1.InjectQueue)('analytics-queue')),
    __param(3, (0, bullmq_1.InjectQueue)('cleanup-queue')),
    __metadata("design:paramtypes", [bullmq_2.Queue,
        bullmq_2.Queue,
        bullmq_2.Queue,
        bullmq_2.Queue])
], QueueService);
//# sourceMappingURL=queue.service.js.map