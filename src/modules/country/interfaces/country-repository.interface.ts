import { Country } from '@app/entities/Country';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';

export const COUNTRY_REPOSITORY = Symbol('ICountryRepository');
export interface ICountryRepository {
  paginateCountries(params: PaginationParamsDto): Promise<PaginationResponseDto<Country>>;
  createCountry(country: Country): Promise<Country>;
  isCountryExistsByName(countryName: string): Promise<boolean>;
}
