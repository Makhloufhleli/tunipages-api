import { FileManagerController } from '@app/modules/file-manager/file-manager.controller';
import {
  fileManagerProviders,
  fileManagerProvidersAsync,
} from '@app/modules/file-manager/file-manager.providers';
import {
  IFileManagerModuleAsyncOptions,
  IFileManagerModuleOptions,
} from '@app/modules/file-manager/interfaces/file-manager-options.interface';
import { DynamicModule, Injectable } from '@nestjs/common';

@Injectable()
export class FileManagerModule {
  static forRoot(options: IFileManagerModuleOptions): DynamicModule {
    return {
      module: FileManagerModule,
      controllers: [FileManagerController],
      imports: [],
      providers: [...fileManagerProviders(options)],
      exports: [...fileManagerProviders(options)],
    };
  }

  static forRootAsync(options: IFileManagerModuleAsyncOptions): DynamicModule {
    return {
      module: FileManagerModule,
      controllers: [FileManagerController],
      imports: [...options.imports],
      providers: [...fileManagerProvidersAsync(options)],
      exports: [...fileManagerProvidersAsync(options)],
    };
  }
}
