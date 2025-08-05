import {
  IPermissionService,
  PERMISSION_SERVICE,
} from '@app/modules/permissions/interfaces/permission-service.interface';
import { Controller, Get, Inject, Param } from '@nestjs/common';

@Controller('permissions')
export class PermissionController {
  constructor(
    @Inject(PERMISSION_SERVICE)
    private readonly permissionService: IPermissionService,
  ) {}

  @Get(':userId')
  async getUserPermissions(@Param() userId: number) {
    return this.permissionService.getUserPermissions(userId);
  }
}
