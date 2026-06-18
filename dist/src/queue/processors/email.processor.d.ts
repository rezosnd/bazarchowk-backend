import { WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { EmailService } from '../../email/email.service';
export declare class EmailProcessor extends WorkerHost {
    private readonly emailService;
    private readonly logger;
    constructor(emailService: EmailService);
    process(job: Job<any, any, string>): Promise<any>;
}
