import { Admin } from '@app/entities/Admin';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';

export const ADMIN_REPOSITORY = Symbol('ADMIN_REPOSITORY');
export interface IAdminRepository {
  createAdmin(admin: Admin): Promise<Admin>;
  paginateAdmins(params: PaginationParamsDto): Promise<PaginationResponseDto<Admin>>;
  isEmailExists(email: string): Promise<boolean>;
}
