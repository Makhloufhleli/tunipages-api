import { CreateBusinessSectorDto } from '@app/modules/business-sector/dto/create-business-sector.dto';
import { ReadBusinessSectorDto } from '@app/modules/business-sector/dto/read-business-sector.dto';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';

export const BUSINESS_SECTOR_SERVICE = Symbol('BUSINESS_SECTOR_SERVICE');
export interface IBusinessSectorService {
  createBusinessSector(
    createBusinessSectorDto: CreateBusinessSectorDto,
  ): Promise<ReadBusinessSectorDto>;
  paginateBusinessSectors(
    params: PaginationParamsDto,
  ): Promise<PaginationResponseDto<ReadBusinessSectorDto>>;
}
