import { BusinessSector } from '@app/entities/BusinessSector';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';

export const BUSINESS_SECTOR_REPOSITORY = Symbol('BUSINESS_SECTOR_REPOSITORY');
export interface IBusinessSectorRepository {
  createBusinessSector(businessSector: BusinessSector): Promise<BusinessSector>;
  paginateActivities(params: PaginationParamsDto): Promise<PaginationResponseDto<BusinessSector>>;
}
