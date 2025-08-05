import { CurrencyController } from '@app/modules/currency/currency.controller';
import { currencyProviders } from '@app/modules/currency/currency.providers';
import { Module } from '@nestjs/common';

@Module({
  imports: [],
  controllers: [CurrencyController],
  providers: [...currencyProviders],
  exports: [...currencyProviders],
})
export class CurrencyModule {}
