import { FileManagerService } from '@app/modules/file-manager/file-manager.service';
import {
  FILE_MANAGER_OPTIONS,
  IFileManagerModuleAsyncOptions,
  IFileManagerModuleOptions,
} from '@app/modules/file-manager/interfaces/file-manager-options.interface';
import { FILE_MANAGER_SERVICE } from '@app/modules/file-manager/interfaces/file-manager-service.interface';
import { Provider } from '@nestjs/common';

const FileManagerServiceProviders: Provider[] = [
  {
    provide: FILE_MANAGER_SERVICE,
    useClass: FileManagerService,
  },
];

export const fileManagerProviders = (options: IFileManagerModuleOptions): Provider[] => {
  return [
    ...FileManagerServiceProviders,
    {
      provide: FILE_MANAGER_OPTIONS,
      useValue: options,
    },
  ];
};

export const fileManagerProvidersAsync = (options: IFileManagerModuleAsyncOptions): Provider[] => {
  return [
    ...FileManagerServiceProviders,
    {
      provide: FILE_MANAGER_OPTIONS,
      useFactory: options.useFactory,
      inject: options.inject,
    },
  ];
};
