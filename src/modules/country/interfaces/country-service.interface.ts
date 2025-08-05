import { Country } from '@app/entities/Country';
import { CreateCountryDto } from '@app/modules/country/dto/create-country.dto';
import { ReadCountryDto } from '@app/modules/country/dto/read-country.dto';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';

export const COUNTRY_SERVICE = Symbol('ICountryService');
export interface ICountryService {
  paginateCountries(params: PaginationParamsDto): Promise<PaginationResponseDto<Country>>;
  createCountry(country: CreateCountryDto): Promise<ReadCountryDto>;
  isCountryExistsByName(countryName: string): Promise<boolean>;
}
