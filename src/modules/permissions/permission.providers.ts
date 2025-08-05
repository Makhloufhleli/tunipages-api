import { PERMISSION_REPOSITORY } from '@app/modules/permissions/interfaces/permission-repository.interface';
import { PERMISSION_SERVICE } from '@app/modules/permissions/interfaces/permission-service.interface';
import { PermissionRepository } from '@app/modules/permissions/permission.repository';
import { PermissionService } from '@app/modules/permissions/permission.service';
import { Provider } from '@nestjs/common';

export const permissionProviders: Provider[] = [
  {
    provide: PERMISSION_REPOSITORY,
    useClass: PermissionRepository,
  },
  {
    provide: PERMISSION_SERVICE,
    useClass: PermissionService,
  },
];
