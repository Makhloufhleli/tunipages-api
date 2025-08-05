import { TryCatch } from '@app/decorators/try-catch.decorator';
import { Country } from '@app/entities/Country';
import { CreateCountryDto } from '@app/modules/country/dto/create-country.dto';
import { ReadCountryDto } from '@app/modules/country/dto/read-country.dto';
import {
  COUNTRY_REPOSITORY,
  ICountryRepository,
} from '@app/modules/country/interfaces/country-repository.interface';
import { ICountryService } from '@app/modules/country/interfaces/country-service.interface';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { ConflictException, Inject, Injectable } from '@nestjs/common';

@Injectable()
export class CountryService implements ICountryService {
  constructor(
    @Inject(COUNTRY_REPOSITORY)
    private readonly countryRepository: ICountryRepository,
  ) {}

  @TryCatch()
  async isCountryExistsByName(countryName: string): Promise<boolean> {
    return await this.countryRepository.isCountryExistsByName(countryName);
  }

  @InjectMapper()
  private readonly classMapper: Mapper;

  /**
   * The function `paginateCountries` takes in a `PaginationParamsDto` object as a parameter and
   * returns a `Promise` that resolves to a `PaginationResponseDto` containing a list of
   * `ReadCountryDto` objects.
   * @param {PaginationParamsDto} params - An object of type PaginationParamsDto that contains the
   * parameters for pagination.
   * @returns a Promise that resolves to a PaginationResponseDto<ReadCountryDto>.
   */
  @TryCatch()
  async paginateCountries(params: PaginationParamsDto): Promise<PaginationResponseDto<Country>> {
    const res = await this.countryRepository.paginateCountries(params);
    const mappedData = await this.classMapper.mapArrayAsync(res.results, Country, ReadCountryDto);
    return {
      ...res,
      results: mappedData as Country[],
    };
  }

  /**
   * The function creates a new country using the provided data and returns the created country.
   * @param {CreateCountryDto} country - The parameter `country` is of type `CreateCountryDto`.
   * @returns a Promise that resolves to a ReadCountryDto object.
   */
  @TryCatch()
  async createCountry(country: CreateCountryDto): Promise<ReadCountryDto> {
    if (await this.countryRepository.isCountryExistsByName(country.name)) {
      throw new ConflictException(`Country with name ${country.name} already exists`);
    }
    return await this.classMapper.mapAsync(
      await this.countryRepository.createCountry(
        await this.classMapper.mapAsync(country, CreateCountryDto, Country),
      ),
      Country,
      ReadCountryDto,
    );
  }
}
