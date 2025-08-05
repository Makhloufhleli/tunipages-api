import { PermissionController } from '@app/modules/permissions/permission.constroller';
import { permissionProviders } from '@app/modules/permissions/permission.providers';
import { Module } from '@nestjs/common';

@Module({
  controllers: [PermissionController],
  providers: [...permissionProviders],
  exports: [...permissionProviders],
})
export class PermissionsModule {}
