export declare class FilesService {
    private s3Client;
    private bucketName;
    private cdnUrl;
    constructor();
    uploadFile(file: Express.Multer.File, folder?: string): Promise<string>;
}
