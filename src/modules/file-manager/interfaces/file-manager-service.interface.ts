import { FileTag } from '@app/modules/file-manager/enum/file-tag.enum';

export const FILE_MANAGER_SERVICE = Symbol('FILE_MANAGER_SERVICE');

export interface IFileManagerService {
  uploadFile(file: Express.Multer.File, tag: FileTag): Promise<string>;
  deleteFile(fileUrl: string, fileTeg: FileTag): Promise<void>;
}
