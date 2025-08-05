import { TryCatch } from '@app/decorators/try-catch.decorator';
import { CreateCurrencyDto } from '@app/modules/currency/dto/create-currency.dto';
import { ReadCurrencyDto } from '@app/modules/currency/dto/read-currency.dto';
import {
  CURRENCY_REPOSITORY,
  ICurrencyRepository,
} from '@app/modules/currency/interfaces/currency-repository.interface';
import { ICurrencyService } from '@app/modules/currency/interfaces/currency-service.interface';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';
import { Inject, Injectable } from '@nestjs/common';
@Injectable()
export class CurrencyService implements ICurrencyService {
  constructor(
    @Inject(CURRENCY_REPOSITORY)
    private readonly currencyRepository: ICurrencyRepository,
  ) {}

  /**
   * The function `deleteCurrency` is an asynchronous function that deletes a currency based on its ID
   * and returns a boolean indicating whether the deletion was successful or not.
   * @param {number} id - The `id` parameter is a number that represents the unique identifier of the
   * currency that needs to be deleted.
   * @returns a Promise that resolves to a boolean value.
   */
  @TryCatch()
  async deleteCurrency(id: number): Promise<boolean> {
    return await this.currencyRepository.deleteCurrency(id);
  }

  /**
   * The function `getCurrencyByCode` retrieves a currency by its code and returns a promise that
   * resolves to a `ReadCurrencyDto` object.
   * @param {string} code - A string representing the currency code.
   * @returns a Promise that resolves to a ReadCurrencyDto object.
   */
  @TryCatch()
  async getCurrencyByCode(code: string): Promise<ReadCurrencyDto> {
    return await this.currencyRepository.getCurrencyByCode(code);
  }

  /**
   * The function `paginateCurrencies` takes in a `PaginationParamsDto` object as a parameter and
   * returns a `Promise` that resolves to a `PaginationResponseDto` containing a list of
   * `ReadCurrencyDto` objects.
   * @param {PaginationParamsDto} params - An object of type PaginationParamsDto that contains the
   * parameters for pagination.
   * @returns a Promise that resolves to a PaginationResponseDto<ReadCurrencyDto>.
   */
  @TryCatch()
  async paginateCurrencies(
    params: PaginationParamsDto,
  ): Promise<PaginationResponseDto<ReadCurrencyDto>> {
    return await this.currencyRepository.paginateCurrencies(params);
  }

  /**
   * The function creates a new currency using the provided data and returns the created currency.
   * @param {CreateCurrencyDto} currency - The parameter `currency` is of type `CreateCurrencyDto`.
   * @returns a Promise that resolves to a ReadCurrencyDto object.
   */
  @TryCatch()
  async createCurrency(currency: CreateCurrencyDto): Promise<ReadCurrencyDto> {
    return await this.currencyRepository.createCurrency(currency);
  }
}
