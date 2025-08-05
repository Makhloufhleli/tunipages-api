import { CreateCurrencyDto } from '@app/modules/currency/dto/create-currency.dto';
import { ReadCurrencyDto } from '@app/modules/currency/dto/read-currency.dto';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';

export const CURRENCY_SERVICE = Symbol('ICurrencyService');
export interface ICurrencyService {
  paginateCurrencies(params: PaginationParamsDto): Promise<PaginationResponseDto<ReadCurrencyDto>>;
  createCurrency(currency: CreateCurrencyDto): Promise<ReadCurrencyDto>;
  getCurrencyByCode(code: string): Promise<ReadCurrencyDto>;
  deleteCurrency(id: number): Promise<boolean>;
}
