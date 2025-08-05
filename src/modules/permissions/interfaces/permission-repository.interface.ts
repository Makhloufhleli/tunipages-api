import { Permission } from '@app/entities/Permission';
import { ReadPermissionDto } from '@app/modules/permissions/dto/read-permission.dto';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';
import { DeepPartial } from 'typeorm';

export const PERMISSION_REPOSITORY = Symbol('PERMISSION_REPOSITORY');
export interface IPermissionRepository {
  paginatePermissions(
    params: PaginationParamsDto,
  ): Promise<PaginationResponseDto<ReadPermissionDto>>;
  createPermission(createPermissionDto: DeepPartial<Permission>): Promise<ReadPermissionDto>;
  deletePermission(id: number): Promise<boolean>;
  getUserPermissions(userId: number): Promise<ReadPermissionDto[]>;
}
