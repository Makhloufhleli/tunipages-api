import { TryCatch } from '@app/decorators/try-catch.decorator';
import { Country } from '@app/entities/Country';
import { ICountryRepository } from '@app/modules/country/interfaces/country-repository.interface';
import { BaseRepository } from '@app/shared/base.repository';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';
import { Injectable } from '@nestjs/common';
import { DataSource, SelectQueryBuilder } from 'typeorm';

@Injectable()
export class CountryRepository extends BaseRepository<Country> implements ICountryRepository {
  constructor(private readonly dataSource: DataSource) {
    super(Country, dataSource);
  }

  /**
   * The function checks if a country exists by its name in a database using TypeScript and returns a
   * promise that resolves to a boolean value.
   * @param {string} countryName - The `countryName` parameter is a string that represents the name of
   * a country.
   * @returns a Promise that resolves to a boolean value.
   */
  @TryCatch()
  async isCountryExistsByName(countryName: string): Promise<boolean> {
    return (
      (await this.createQueryBuilder('country')
        .where('country.name = :name', { name: countryName })
        .getCount()) > 0
    );
  }

  /**
   * The function `paginateCountries` takes in a `PaginationParamsDto` object and returns a `Promise`
   * that resolves to a `PaginationResponseDto` containing a list of `Country` objects.
   * @param {PaginationParamsDto} params - The `params` parameter is an object of type
   * `PaginationParamsDto` which contains the following properties:
   * @returns The function `paginateCountries` returns a Promise that resolves to a
   * `PaginationResponseDto` object containing a list of `Country` objects.
   */
  async paginateCountries(params: PaginationParamsDto): Promise<PaginationResponseDto<Country>> {
    const { keyword } = params;
    const queryBuilder: SelectQueryBuilder<Country> = this.createQueryBuilder('country')
      .leftJoinAndSelect('country.regions', 'regions')
      .where(keyword ? 'country.code LIKE :code' : 'true', {
        code: `%${params.keyword}%`,
      });
    return await this.paginate(queryBuilder, params, 'country');
  }

  /**
   * The function creates a new country and returns it as a promise.
   * @param {Country} country - The `country` parameter is an object of type `Country` that
   * represents a country entity.
   * @returns a Promise that resolves to a Country object.
   */
  async createCountry(country: Country): Promise<Country> {
    return await this.save(country);
  }
}
