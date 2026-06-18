import { Controller, Post, UseInterceptors, UploadedFile, UseGuards, Body, ParseFilePipe, MaxFileSizeValidator } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { FilesService } from './files.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiConsumes, ApiBody } from '@nestjs/swagger';

@ApiTags('File Management')
@Controller('files')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @Post('upload')
  @ApiOperation({ summary: 'Upload a media or document file' })
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
        folder: {
          type: 'string',
          example: 'profiles',
          description: 'Folder classification (profiles, shops, products, prescriptions, documents)'
        }
      },
    },
  })
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(
    @UploadedFile(
      new ParseFilePipe({
        validators: [
          new MaxFileSizeValidator({ maxSize: 10 * 1024 * 1024 }), // 10MB max size limit
        ],
      })
    ) file: Express.Multer.File,
    @Body('folder') folder?: string
  ) {
    const validFolders = ['profiles', 'shops', 'products', 'prescriptions', 'documents', 'general'];
    const uploadFolder = validFolders.includes(folder || '') ? folder : 'general';
    
    const url = await this.filesService.uploadFile(file, uploadFolder);
    return { url };
  }
}
