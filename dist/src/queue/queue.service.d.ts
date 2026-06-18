import { OnModuleInit } from '@nestjs/common';
import { Queue } from 'bullmq';
export declare class QueueService implements OnModuleInit {
    private readonly emailQueue;
    private readonly notificationQueue;
    private readonly analyticsQueue;
    private readonly cleanupQueue;
    private readonly logger;
    constructor(emailQueue: Queue, notificationQueue: Queue, analyticsQueue: Queue, cleanupQueue: Queue);
    onModuleInit(): Promise<void>;
    enqueueEmail(jobName: string, data: any): Promise<import("bullmq").Job<any, any, string>>;
    enqueueNotification(jobName: string, data: any): Promise<import("bullmq").Job<any, any, string>>;
    enqueueAnalytics(jobName: string, data: any): Promise<import("bullmq").Job<any, any, string>>;
}
