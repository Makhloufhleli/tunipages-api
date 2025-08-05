import { FileTag } from '@app/modules/file-manager/enum/file-tag.enum';
import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';

export class UploadFileDto {
  @ApiProperty({
    type: 'string',
    format: 'binary',
  })
  file: Express.Multer.File[];

  @ApiProperty({
    enum: FileTag,
  })
  @AutoMap()
  tag: FileTag;
}
