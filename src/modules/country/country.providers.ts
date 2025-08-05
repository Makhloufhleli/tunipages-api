import { CountryMapper } from '@app/modules/country/country.mapper';
import { CountryRepository } from '@app/modules/country/country.repository';
import { CountryService } from '@app/modules/country/country.service';
import { COUNTRY_REPOSITORY } from '@app/modules/country/interfaces/country-repository.interface';
import { COUNTRY_SERVICE } from '@app/modules/country/interfaces/country-service.interface';
import { Provider } from '@nestjs/common';

export const countryProviders: Provider[] = [
  { provide: COUNTRY_REPOSITORY, useClass: CountryRepository },
  { provide: COUNTRY_SERVICE, useClass: CountryService },
  CountryMapper,
];
