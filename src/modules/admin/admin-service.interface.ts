import { CreateAdminDto } from '@app/modules/admin/dto/create-admin.dto';
import { ReadAdminDto } from '@app/modules/admin/dto/read-admin.dto';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';

export const ADMIN_SERVICE = Symbol('ADMIN_SERVICE');
export interface IAdminService {
  createAdmin(createAdminDto: CreateAdminDto): Promise<ReadAdminDto>;
  paginateAdmins(params: PaginationParamsDto): Promise<PaginationResponseDto<ReadAdminDto>>;
}
