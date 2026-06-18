import { ExceptionFilter, ArgumentsHost } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
export declare class GlobalExceptionFilter implements ExceptionFilter {
    private readonly prisma;
    private readonly logger;
    constructor(prisma: PrismaService);
    catch(exception: unknown, host: ArgumentsHost): Promise<void>;
}
