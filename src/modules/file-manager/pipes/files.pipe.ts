import { UploadFileDto } from '@app/modules/file-manager/dto/upload-file.dto';
import { FileValidator, HttpStatus, ParseFilePipe } from '@nestjs/common';

const fileTypePredicate = (mimetype: string) => mimetype.match(/image\/.*/);

export class FileTypeValidator extends FileValidator {
  isValid(file?: UploadFileDto): boolean | Promise<boolean> {
    return (
      (file?.file.length ?? 0) > 0 && file.file.every(({ mimetype }) => fileTypePredicate(mimetype))
    );
  }

  buildErrorMessage(): string {
    return `Validation failed (expected type is image/*)`;
  }
}

export class FilesPipe extends ParseFilePipe {
  constructor() {
    super({
      errorHttpStatusCode: HttpStatus.UNPROCESSABLE_ENTITY,
      validators: [new FileTypeValidator({})],
    });
  }
}
