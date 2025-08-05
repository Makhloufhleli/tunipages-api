import { TryCatch } from '@app/decorators/try-catch.decorator';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';
import { Injectable } from '@nestjs/common';
import { DataSource, EntityTarget, Repository, SelectQueryBuilder } from 'typeorm';

@Injectable()
export class BaseRepository<T> extends Repository<T> {
  constructor(target: EntityTarget<T>, dataSource: DataSource) {
    super(target, dataSource.createEntityManager());
  }

  @TryCatch()
  protected async paginate(
    queryBuilder: SelectQueryBuilder<T>,
    params: PaginationParamsDto,
    alias: string,
  ): Promise<PaginationResponseDto<T>> {
    const [results, total] = await queryBuilder
      .orderBy(params.orderBy ? `${alias}.${params.orderBy}` : `${alias}.id`, params.order)
      .skip((params.page - 1) * params.itemsPerPage)
      .take(params.itemsPerPage)
      .getManyAndCount();

    const lastPage = Math.ceil(total / params.itemsPerPage);
    const nextPage = params.page + 1 > lastPage ? null : params.page + 1;
    const previousPage = params.page - 1 < 1 ? null : params.page - 1;
    return {
      results,
      total,
      totalPerPage: results.length,
      nextPage,
      previousPage,
      lastPage,
    };
  }
}
