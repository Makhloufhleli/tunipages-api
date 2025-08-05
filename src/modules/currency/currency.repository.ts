import { ThrowNotFound } from '@app/decorators/throw-not-found.decorator';
import { TryCatch } from '@app/decorators/try-catch.decorator';
import { Currency } from '@app/entities/Currency';
import { ReadCurrencyDto } from '@app/modules/currency/dto/read-currency.dto';
import { ICurrencyRepository } from '@app/modules/currency/interfaces/currency-repository.interface';
import { BaseRepository } from '@app/shared/base.repository';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';
import { Injectable } from '@nestjs/common';
import { DataSource, SelectQueryBuilder } from 'typeorm';

@Injectable()
export class CurrencyRepository extends BaseRepository<Currency> implements ICurrencyRepository {
  constructor(private readonly dataSource: DataSource) {
    super(Currency, dataSource);
  }

  /**
   * The function `deleteCurrency` deletes a currency record from the database based on the provided ID
   * and returns a promise that resolves to a boolean indicating the success of the operation.
   * @param {number} id - The `id` parameter is a number that represents the unique identifier of the
   * currency that needs to be deleted.
   * @returns a Promise that resolves to a boolean value.
   */
  @TryCatch()
  @ThrowNotFound()
  async deleteCurrency(id: number): Promise<boolean> {
    return (
      (
        await this.createQueryBuilder('currency')
          .delete()
          .where('currency.id = :id', { id })
          .execute()
      ).affected > 0
    );
  }

  /**
   * The function `getCurrencyByCode` retrieves a currency object based on the provided currency code.
   * @param {string} code - A string representing the currency code.
   * @returns a Promise that resolves to a ReadCurrencyDto object.
   */
  @TryCatch()
  @ThrowNotFound()
  async getCurrencyByCode(code: string): Promise<ReadCurrencyDto> {
    return await this.createQueryBuilder('currency')
      .where('currency.code = :code', { code })
      .getOne();
  }

  /**
   * The function `paginateCurrencies` takes in a `PaginationParamsDto` object and returns a `Promise`
   * that resolves to a `PaginationResponseDto` containing a list of `Currency` objects.
   * @param {PaginationParamsDto} params - The `params` parameter is an object of type
   * `PaginationParamsDto` which contains the following properties:
   * @returns The function `paginateCurrencies` returns a Promise that resolves to a
   * `PaginationResponseDto` object containing a list of `Currency` objects.
   */
  @TryCatch()
  async paginateCurrencies(
    params: PaginationParamsDto,
  ): Promise<PaginationResponseDto<ReadCurrencyDto>> {
    const { keyword } = params;
    const queryBuilder: SelectQueryBuilder<Currency> = this.createQueryBuilder('currency')
      .where(keyword ? 'currency.code LIKE :code' : 'true', {
        code: `%${params.keyword}%`,
      })
      .andWhere(keyword ? 'currency.name LIKE :name' : 'true', {
        name: `%${params.keyword}%`,
      });
    return await this.paginate(queryBuilder, params, 'currency');
  }

  /**
   * The function creates a new currency and returns it as a promise.
   * @param {Currency} currency - The `currency` parameter is an object of type `Currency` that
   * represents a currency entity.
   * @returns a Promise that resolves to a Currency object.
   */
  @TryCatch()
  async createCurrency(currency: Currency): Promise<Currency> {
    return await this.save(currency);
  }
}
