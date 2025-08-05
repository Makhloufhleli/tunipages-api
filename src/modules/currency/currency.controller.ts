import { Public } from '@app/decorators/public.decorator';
import { CreateCurrencyDto } from '@app/modules/currency/dto/create-currency.dto';
import { ReadCurrencyDto } from '@app/modules/currency/dto/read-currency.dto';
import {
  CURRENCY_SERVICE,
  ICurrencyService,
} from '@app/modules/currency/interfaces/currency-service.interface';
import { CreateCurrencyDocs } from '@app/modules/currency/openApi/create-currency.docs';
import { PaginateCurrencyDocs } from '@app/modules/currency/openApi/paginate-currencies.dto';
import { BaseController } from '@app/shared/base.controller';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { Body, Controller, Delete, Inject, Param, Query } from '@nestjs/common';
import { ApiSecurity, ApiTags } from '@nestjs/swagger';

@ApiSecurity('JWT-auth')
@ApiTags('currencies')
@Controller('currencies')
export class CurrencyController extends BaseController {
  constructor(
    @Inject(CURRENCY_SERVICE)
    private readonly currencyService: ICurrencyService,
  ) {
    super();
  }

  /**
   * The function creates a currency using the provided data and returns the result.
   * @param {CreateCurrencyDto} createCurrencyDto - The `createCurrencyDto` parameter is an object of
   * type `CreateCurrencyDto`. It is passed as the request body in the HTTP POST request to the
   * `createCurrency` endpoint.
   * @returns The result of the `createCurrency` method is being returned.
   */
  @CreateCurrencyDocs()
  async createCurrency(@Body() createCurrencyDto: CreateCurrencyDto): Promise<ReadCurrencyDto> {
    return await this.currencyService.createCurrency(createCurrencyDto);
  }

  /**
   * The function `paginateCurrencies` asynchronously paginates currencies using the provided
   * parameters.
   * @param {PaginationParamsDto} params - The `params` parameter is an object of type
   * `PaginationParamsDto`. It contains the necessary information for paginating currencies, such as
   * the page number, page size, and any additional filters or sorting options.
   * @returns The function `paginateCurrencies` is returning the result of the `catchAsync` function,
   * which is the result of the `currencyService.paginateCurrencies` function.
   */
  @PaginateCurrencyDocs()
  async paginateCurrencies(@Query() params: PaginationParamsDto) {
    return await this.currencyService.paginateCurrencies(params);
  }

  @Delete(':id')
  @Public()
  async deleteCurrency(@Param('id') id: number) {
    return await this.currencyService.deleteCurrency(id);
  }
}
