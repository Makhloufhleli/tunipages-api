import { CreateRegionDto } from '@app/modules/region/dto/create-region.dto';
import { ReadRegionDto } from '@app/modules/region/dto/read-region.dto';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';

export const REGION_SERVICE = Symbol('IRegionService');
export interface IRegionService {
  paginateRegions(params: PaginationParamsDto): Promise<PaginationResponseDto<ReadRegionDto>>;
  createRegion(region: CreateRegionDto): Promise<ReadRegionDto>;
  getRegionByCode(code: string): Promise<ReadRegionDto>;
}
