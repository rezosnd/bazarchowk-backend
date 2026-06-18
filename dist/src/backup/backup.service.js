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
var BackupService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.BackupService = void 0;
const common_1 = require("@nestjs/common");
const schedule_1 = require("@nestjs/schedule");
const prisma_service_1 = require("../prisma/prisma.service");
const client_s3_1 = require("@aws-sdk/client-s3");
const child_process_1 = require("child_process");
const util_1 = require("util");
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const execAsync = (0, util_1.promisify)(child_process_1.exec);
let BackupService = BackupService_1 = class BackupService {
    prisma;
    logger = new common_1.Logger(BackupService_1.name);
    s3;
    bucket;
    constructor(prisma) {
        this.prisma = prisma;
        this.bucket = process.env.R2_BUCKET_NAME || 'bazarchowk-backups';
        this.s3 = new client_s3_1.S3Client({
            region: 'auto',
            endpoint: process.env.R2_ENDPOINT,
            credentials: {
                accessKeyId: process.env.R2_ACCESS_KEY_ID || '',
                secretAccessKey: process.env.R2_SECRET_ACCESS_KEY || '',
            },
        });
    }
    onModuleInit() {
        this.logger.log('Backup Service initialized. Daily backup scheduled at 03:00 AM.');
    }
    async runScheduledBackup() {
        this.logger.log('[CRON] Starting automated daily database backup...');
        await this.performBackup('AUTO', null);
    }
    async performBackup(type, triggeredBy) {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const filename = `backup-${timestamp}.sql.gz`;
        const localPath = path.join(process.cwd(), 'tmp', filename);
        if (!fs.existsSync(path.join(process.cwd(), 'tmp'))) {
            fs.mkdirSync(path.join(process.cwd(), 'tmp'), { recursive: true });
        }
        const backupLog = await this.prisma.backupLog.create({
            data: {
                filename,
                storageKey: `db-backups/${filename}`,
                storageBucket: this.bucket,
                status: 'PENDING',
                type,
                triggeredBy,
            }
        });
        try {
            const dbUrl = process.env.DATABASE_URL;
            this.logger.log(`[BACKUP] Running pg_dump → ${filename}`);
            await execAsync(`pg_dump "${dbUrl}" | gzip > "${localPath}"`);
            const fileBuffer = fs.readFileSync(localPath);
            const fileSizeBytes = BigInt(fileBuffer.length);
            this.logger.log(`[BACKUP] Uploading ${filename} to R2 bucket: ${this.bucket}`);
            await this.s3.send(new client_s3_1.PutObjectCommand({
                Bucket: this.bucket,
                Key: `db-backups/${filename}`,
                Body: fileBuffer,
                ContentType: 'application/gzip',
                Metadata: {
                    'backup-type': type,
                    'triggered-by': triggeredBy || 'scheduler',
                    'timestamp': new Date().toISOString(),
                }
            }));
            await this.prisma.backupLog.update({
                where: { id: backupLog.id },
                data: { status: 'SUCCESS', sizeBytes: fileSizeBytes }
            });
            this.logger.log(`[BACKUP] ✅ Successfully uploaded ${filename} (${fileSizeBytes} bytes)`);
            fs.unlinkSync(localPath);
            return { success: true, filename, sizeBytes: fileSizeBytes.toString() };
        }
        catch (error) {
            this.logger.error(`[BACKUP] ❌ Backup FAILED: ${error.message}`, error.stack);
            await this.prisma.backupLog.update({
                where: { id: backupLog.id },
                data: { status: 'FAILED', errorMessage: error.message }
            });
            if (fs.existsSync(localPath))
                fs.unlinkSync(localPath);
            throw error;
        }
    }
    async listBackupsFromR2() {
        const response = await this.s3.send(new client_s3_1.ListObjectsV2Command({
            Bucket: this.bucket,
            Prefix: 'db-backups/',
        }));
        return response.Contents || [];
    }
    async getBackupHistory(page = 1, limit = 20) {
        const skip = (page - 1) * limit;
        const [logs, total] = await Promise.all([
            this.prisma.backupLog.findMany({
                orderBy: { createdAt: 'desc' },
                take: limit,
                skip,
            }),
            this.prisma.backupLog.count()
        ]);
        return { data: logs, total, page, limit };
    }
};
exports.BackupService = BackupService;
__decorate([
    (0, schedule_1.Cron)('0 3 * * *'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], BackupService.prototype, "runScheduledBackup", null);
exports.BackupService = BackupService = BackupService_1 = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], BackupService);
//# sourceMappingURL=backup.service.js.map