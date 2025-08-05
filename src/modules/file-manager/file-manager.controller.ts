import { UploadFileDocs } from '@app/modules/file-manager/docs/file-manager.swagger';
import { FileTag } from '@app/modules/file-manager/enum/file-tag.enum';
import {
  FILE_MANAGER_SERVICE,
  IFileManagerService,
} from '@app/modules/file-manager/interfaces/file-manager-service.interface';
import { FilesPipe } from '@app/modules/file-manager/pipes/files.pipe';
import { Controller, Inject, Param, Post, UploadedFiles, UseInterceptors } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';

@Controller('files')
export class FileManagerController {
  @Inject(FILE_MANAGER_SERVICE)
  private readonly fileManagerService: IFileManagerService;

  @UploadFileDocs()
  @Post(':tag')
  @UseInterceptors(FileInterceptor('file'))
  async uploadFile(
    @UploadedFiles(FilesPipe) file: Express.Multer.File,
    @Param('namespace') tag: FileTag,
  ) {
    return await this.fileManagerService.uploadFile(file, tag);
  }
}
