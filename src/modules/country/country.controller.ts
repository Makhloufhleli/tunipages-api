import { Country } from '@app/entities/Country';
import { CreateCountryDto } from '@app/modules/country/dto/create-country.dto';
import { ReadCountryDto } from '@app/modules/country/dto/read-country.dto';
import {
  COUNTRY_SERVICE,
  ICountryService,
} from '@app/modules/country/interfaces/country-service.interface';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';
import { Body, Controller, Get, Inject, Post, Query } from '@nestjs/common';
import { ApiOkResponse, ApiSecurity, ApiTags } from '@nestjs/swagger';

@Controller('country')
@ApiSecurity('JWT-auth')
@ApiTags('countries')
export class CountryController {
  @Inject(COUNTRY_SERVICE)
  private readonly countryService: ICountryService;

  @Post()
  async createCountry(@Body() createCountryDto: CreateCountryDto): Promise<ReadCountryDto> {
    return await this.countryService.createCountry(createCountryDto);
  }

  @Get()
  @ApiOkResponse({ type: PaginationResponseDto<ReadCountryDto> })
  async paginateCountries(
    @Query() params: PaginationParamsDto,
  ): Promise<PaginationResponseDto<Country>> {
    return await this.countryService.paginateCountries(params);
  }
}
