import { Injectable, BadRequestException, InternalServerErrorException } from '@nestjs/common';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import { extname } from 'path';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class FilesService {
  private s3Client: S3Client;
  private bucketName: string;
  private cdnUrl: string;

  constructor() {
    this.bucketName = process.env.S3_BUCKET || 'bazarchowk-media';
    this.cdnUrl = process.env.CDN_URL || `https://${this.bucketName}.s3.amazonaws.com`;

    this.s3Client = new S3Client({
      region: process.env.S3_REGION || 'auto', // 'auto' for Cloudflare R2
      endpoint: process.env.S3_ENDPOINT, // e.g., https://<account_id>.r2.cloudflarestorage.com
      credentials: {
        accessKeyId: process.env.S3_ACCESS_KEY || 'dummy_key',
        secretAccessKey: process.env.S3_SECRET_KEY || 'dummy_secret',
      },
      // Cloudflare R2 requires path style to be false for custom domains, true for standard endpoints
      forcePathStyle: true,
    });
  }

  async uploadFile(file: Express.Multer.File, folder: string = 'general'): Promise<string> {
    if (!file) {
      throw new BadRequestException('No file provided');
    }

    // Validate mime type for media and docs
    const allowedMimeTypes = [
      'image/jpeg', 'image/png', 'image/webp', 'image/gif',
      'application/pdf', 'application/msword',
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document'
    ];
    if (!allowedMimeTypes.includes(file.mimetype)) {
      throw new BadRequestException('Invalid file type');
    }

    const uniqueFilename = `${folder}/${uuidv4()}${extname(file.originalname)}`;

    const command = new PutObjectCommand({
      Bucket: this.bucketName,
      Key: uniqueFilename,
      Body: file.buffer,
      ContentType: file.mimetype,
      // ACL: 'public-read' // Cloudflare R2 might not support ACL, handle via public bucket policy
    });

    try {
      await this.s3Client.send(command);
      return `${this.cdnUrl}/${uniqueFilename}`;
    } catch (error) {
      console.error('S3 Upload Error:', error);
      throw new InternalServerErrorException('Failed to upload file to cloud storage');
    }
  }
}
