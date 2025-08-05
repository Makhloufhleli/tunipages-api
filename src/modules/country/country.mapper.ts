/* eslint-disable @typescript-eslint/no-unnecessary-condition */
import { Country } from '@app/entities/Country';
import { Region } from '@app/entities/Region';
import { CreateCountryDto } from '@app/modules/country/dto/create-country.dto';
import { ReadCountryDto } from '@app/modules/country/dto/read-country.dto';
import { CreateRegionDto } from '@app/modules/region/dto/create-region.dto';
import { ReadRegionDto } from '@app/modules/region/dto/read-region.dto';
import type { MappingProfile } from '@automapper/core';
import { createMap, Mapper } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';

@Injectable()
export class CountryMapper extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  override get profile(): MappingProfile {
    return (mapper: Mapper) => {
      createMap<CreateCountryDto, Country>(mapper, CreateCountryDto, Country);
      createMap<CreateRegionDto, Region>(mapper, CreateRegionDto, Region);
      createMap<Country, ReadCountryDto>(mapper, Country, ReadCountryDto);
      createMap<Region, ReadRegionDto>(mapper, Region, ReadRegionDto);
    };
  }
}
