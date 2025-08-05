import { CountryController } from '@app/modules/country/country.controller';
import { countryProviders } from '@app/modules/country/country.providers';
import { Module } from '@nestjs/common';

@Module({
  imports: [],
  controllers: [CountryController],
  providers: [...countryProviders],
  exports: [...countryProviders],
})
export class CountryModule {}
