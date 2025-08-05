import { Currency } from '@app/entities/Currency';
import { ReadCurrencyDto } from '@app/modules/currency/dto/read-currency.dto';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';
import { DeepPartial } from 'typeorm';

export const CURRENCY_REPOSITORY = Symbol('ICurrencyRepository');
export interface ICurrencyRepository {
  paginateCurrencies(params: PaginationParamsDto): Promise<PaginationResponseDto<ReadCurrencyDto>>;
  createCurrency(currency: DeepPartial<Currency>): Promise<ReadCurrencyDto>;
  getCurrencyByCode(code: string): Promise<ReadCurrencyDto>;
  deleteCurrency(id: number): Promise<boolean>;
}
