import { TryCatch } from '@app/decorators/try-catch.decorator';
import { CreateRegionDto } from '@app/modules/region/dto/create-region.dto';
import { ReadRegionDto } from '@app/modules/region/dto/read-region.dto';
import {
  IRegionRepository,
  REGION_REPOSITORY,
} from '@app/modules/region/interfaces/region-repository.interface';
import { IRegionService } from '@app/modules/region/interfaces/region-service.interface';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';
import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class RegionService implements IRegionService {
  constructor(
    @Inject(REGION_REPOSITORY)
    private readonly regionRepository: IRegionRepository,
  ) {}

  /**
   * The function `getRegionByCode` retrieves a region by its code and returns a promise that
   * resolves to a `ReadRegionDto` object.
   * @param {string} code - A string representing the region code.
   * @returns a Promise that resolves to a ReadRegionDto object.
   */
  @TryCatch()
  async getRegionByCode(code: string): Promise<ReadRegionDto> {
    return await this.regionRepository.getRegionByCode(code);
  }

  /**
   * The function `paginateCurrencies` takes in a `PaginationParamsDto` object as a parameter and
   * returns a `Promise` that resolves to a `PaginationResponseDto` containing a list of
   * `ReadRegionDto` objects.
   * @param {PaginationParamsDto} params - An object of type PaginationParamsDto that contains the
   * parameters for pagination.
   * @returns a Promise that resolves to a PaginationResponseDto<ReadRegionDto>.
   */
  @TryCatch()
  async paginateRegions(
    params: PaginationParamsDto,
  ): Promise<PaginationResponseDto<ReadRegionDto>> {
    return await this.regionRepository.paginateCurrencies(params);
  }

  /**
   * The function creates a new region using the provided data and returns the created region.
   * @param {CreateRegionDto} region - The parameter `region` is of type `CreateRegionDto`.
   * @returns a Promise that resolves to a ReadRegionDto object.
   */
  @TryCatch()
  async createRegion(region: CreateRegionDto): Promise<ReadRegionDto> {
    return await this.regionRepository.createRegion(region);
  }
}
