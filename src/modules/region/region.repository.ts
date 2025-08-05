import { Region } from '@app/entities/Region';
import { ReadRegionDto } from '@app/modules/region/dto/read-region.dto';
import { IRegionRepository } from '@app/modules/region/interfaces/region-repository.interface';
import { BaseRepository } from '@app/shared/base.repository';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';
import { Injectable } from '@nestjs/common';
import { DataSource, SelectQueryBuilder } from 'typeorm';

@Injectable()
export class RegionRepository extends BaseRepository<Region> implements IRegionRepository {
  constructor(private readonly dataSource: DataSource) {
    super(Region, dataSource);
  }

  /**
   * The function `getRegionByCode` retrieves a region object based on the provided region code.
   * @param {string} code - A string representing the region code.
   * @returns a Promise that resolves to a ReadRegionDto object.
   */
  async getRegionByCode(code: string): Promise<ReadRegionDto> {
    return await this.createQueryBuilder('region').where('region.code = :code', { code }).getOne();
  }

  /**
   * The function `paginateCurrencies` takes in a `PaginationParamsDto` object and returns a `Promise`
   * that resolves to a `PaginationResponseDto` containing a list of `Region` objects.
   * @param {PaginationParamsDto} params - The `params` parameter is an object of type
   * `PaginationParamsDto` which contains the following properties:
   * @returns The function `paginateCurrencies` returns a Promise that resolves to a
   * `PaginationResponseDto` object containing a list of `Region` objects.
   */
  async paginateCurrencies(
    params: PaginationParamsDto,
  ): Promise<PaginationResponseDto<ReadRegionDto>> {
    const { keyword } = params;
    const queryBuilder: SelectQueryBuilder<Region> = this.createQueryBuilder('region').where(
      keyword ? 'region.code LIKE :code' : 'true',
      {
        code: `%${params.keyword}%`,
      },
    );
    return await this.paginate(queryBuilder, params, 'region');
  }

  /**
   * The function creates a new region and returns it as a promise.
   * @param {Region} region - The `region` parameter is an object of type `Region` that
   * represents a region entity.
   * @returns a Promise that resolves to a Region object.
   */
  async createRegion(region: Region): Promise<Region> {
    return await this.save(region);
  }
}
