import { Region } from '@app/entities/Region';
import { ReadRegionDto } from '@app/modules/region/dto/read-region.dto';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';
import { DeepPartial } from 'typeorm';

export const REGION_REPOSITORY = Symbol('IRegionRepository');
export interface IRegionRepository {
  paginateCurrencies(params: PaginationParamsDto): Promise<PaginationResponseDto<ReadRegionDto>>;
  createRegion(region: DeepPartial<Region>): Promise<ReadRegionDto>;
  getRegionByCode(code: string): Promise<ReadRegionDto>;
}
