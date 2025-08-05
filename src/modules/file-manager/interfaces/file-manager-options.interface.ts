import { FileManagerOptionsStrategy } from '@app/modules/file-manager/enum/file-options-strategy';
import type { InjectionToken, ModuleMetadata, OptionalFactoryDependency } from '@nestjs/common';
export const FILE_MANAGER_OPTIONS = Symbol('FILE_MANAGER_OPTIONS');
export interface IFileManagerModuleOptions {
  strategy: FileManagerOptionsStrategy;
  localFolderPath?: string;
  awsAccessKeyId?: string;
  awsSecretAccessKey?: string;
  awsBucketName?: string;
  azureStorageAccount?: string;
  azureStorageAccessKey?: string;
  azureContainerName?: string;
}
export interface IFileManagerModuleAsyncOptions extends Pick<ModuleMetadata, 'imports'> {
  useFactory?: (
    ...args: unknown[]
  ) => Promise<IFileManagerModuleOptions> | IFileManagerModuleOptions;
  inject?: Array<InjectionToken | OptionalFactoryDependency>;
}
