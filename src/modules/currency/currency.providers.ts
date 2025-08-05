import { CurrencyRepository } from '@app/modules/currency/currency.repository';
import { CurrencyService } from '@app/modules/currency/currency.service';
import { CURRENCY_REPOSITORY } from '@app/modules/currency/interfaces/currency-repository.interface';
import { CURRENCY_SERVICE } from '@app/modules/currency/interfaces/currency-service.interface';
import { Provider } from '@nestjs/common';

export const currencyProviders: Provider[] = [
  { provide: CURRENCY_REPOSITORY, useClass: CurrencyRepository },
  { provide: CURRENCY_SERVICE, useClass: CurrencyService },
];
