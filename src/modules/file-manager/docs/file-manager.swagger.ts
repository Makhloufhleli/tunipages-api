import { UploadFileDto } from '@app/modules/file-manager/dto/upload-file.dto';
import { FileTag } from '@app/modules/file-manager/enum/file-tag.enum';
import { applyDecorators } from '@nestjs/common';
import { ApiBody, ApiConsumes, ApiOperation, ApiParam, ApiSecurity } from '@nestjs/swagger';

export const UploadFileDocs = () =>
  applyDecorators(
    ApiOperation({
      summary: 'Upload file',
    }),
    ApiSecurity('JWT-auth'),
    ApiConsumes('multipart/form-data'),
    ApiParam({
      name: 'tag',
      type: 'enum',
      enum: FileTag,
    }),
    ApiBody({
      type: UploadFileDto,
    }),
  );

export const DeleteFileDocs = () =>
  applyDecorators(
    ApiOperation({
      summary: 'Delete file',
    }),
    ApiSecurity('JWT-auth'),
  );
