import { TryCatch } from '@app/decorators/try-catch.decorator';
import { FileManagerOptionsStrategy } from '@app/modules/file-manager/enum/file-options-strategy';
import { FileTag } from '@app/modules/file-manager/enum/file-tag.enum';
import {
  FILE_MANAGER_OPTIONS,
  IFileManagerModuleOptions,
} from '@app/modules/file-manager/interfaces/file-manager-options.interface';
import { IFileManagerService } from '@app/modules/file-manager/interfaces/file-manager-service.interface';
import {
  BadRequestException,
  Inject,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';

import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class FileManagerService implements IFileManagerService {
  @Inject(FILE_MANAGER_OPTIONS)
  private readonly fileManagerOptions: IFileManagerModuleOptions;

  @TryCatch()
  async uploadFile(file: Express.Multer.File, tag: FileTag): Promise<string> {
    if (!file) {
      throw new BadRequestException('File not found');
    }
    switch (this.fileManagerOptions.strategy) {
      case FileManagerOptionsStrategy.LOCAL:
        return await this.storeFileLocally(file, tag);
      case FileManagerOptionsStrategy.AWS:
        return ''; // TODO: await this.storeFileOnAws(file, tag);
      case FileManagerOptionsStrategy.AZURE:
        return ''; // TODO: await this.storeFileOnAzure(file, tag);
      default:
        return 'uploads/default.png';
    }
  }

  @TryCatch()
  async deleteFile(fileUrl: string): Promise<void> {
    switch (this.fileManagerOptions.strategy) {
      case FileManagerOptionsStrategy.LOCAL:
        await this.deleteFileLocally(fileUrl);
        break;
      case FileManagerOptionsStrategy.AWS:
        // TODO: await this.deleteFileFromAws(file, tag);
        break;
      case FileManagerOptionsStrategy.AZURE:
        // TODO: await this.deleteFileFromAzure(file, tag);
        break;
      default:
        break;
    }
  }

  @TryCatch()
  async storeFileLocally(file: Express.Multer.File, tag: FileTag): Promise<string> {
    // Create the folder path based on the tag or any other logic you need
    const folderPath = path.join(this.fileManagerOptions.localFolderPath || 'uploads', tag);

    // Ensure the folder exists; you might want to add more error handling here
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }

    // Generate a unique file name or use the original file name
    const uniqueFileName = `${Date.now()}-${file.originalname}`;

    // Construct the full path where the file will be stored
    const filePath = path.join(folderPath, uniqueFileName);

    // Write the file to the specified path
    await fs.promises.writeFile(filePath, file.buffer);

    // Return the file's path (relative to the root or as needed)
    return filePath;
  }

  async deleteFileLocally(fileUrl: string): Promise<void> {
    if (!fileUrl) {
      throw new BadRequestException('File not found');
    }
    const filePath = path.join(this.fileManagerOptions.localFolderPath || 'uploads', fileUrl);

    // Ensure the file exists; you might want to add more error handling here
    if (!fs.existsSync(filePath)) {
      throw new BadRequestException('File not found');
    }

    // Delete the file

    try {
      // Check if the file exists
      if (fs.existsSync(filePath)) {
        // Delete the file
        fs.unlinkSync(filePath);
      } else {
        throw new NotFoundException('File not found');
      }
    } catch (error) {
      // Handle any errors that occur during file deletion
      throw new InternalServerErrorException('Failed to delete the file');
    }
  }
}
