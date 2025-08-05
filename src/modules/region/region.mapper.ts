/* eslint-disable @typescript-eslint/no-unnecessary-condition */
import { Region } from '@app/entities/Region';
import { CreateRegionDto } from '@app/modules/region/dto/create-region.dto';
import { ReadRegionDto } from '@app/modules/region/dto/read-region.dto';
import type { MappingProfile } from '@automapper/core';
import { createMap, forMember, ignore, Mapper } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';

@Injectable()
export class RegionMapper extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  override get profile(): MappingProfile {
    return (mapper: Mapper) => {
      createMap<CreateRegionDto, Region>(
        mapper,
        CreateRegionDto,
        Region,
        forMember((destination) => destination.publishedOffers, ignore()),
      );
      createMap<Region, ReadRegionDto>(mapper, Region, ReadRegionDto);
    };
  }
}
