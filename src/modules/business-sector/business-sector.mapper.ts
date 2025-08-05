/* eslint-disable @typescript-eslint/no-unnecessary-condition */
import { Activity } from '@app/entities/Activity';
import { BusinessSector } from '@app/entities/BusinessSector';
import { CreateActivityDto } from '@app/modules/activity/dto/create-activity.dto';
import { ReadActivityDto } from '@app/modules/activity/dto/read-activity.dto';
import { CreateBusinessSectorDto } from '@app/modules/business-sector/dto/create-business-sector.dto';
import { ReadBusinessSectorDto } from '@app/modules/business-sector/dto/read-business-sector.dto';
import type { MappingProfile } from '@automapper/core';
import { createMap, Mapper } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';

@Injectable()
export class BusinessSectorMapper extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  override get profile(): MappingProfile {
    return (mapper: Mapper) => {
      createMap<CreateBusinessSectorDto, BusinessSector>(
        mapper,
        CreateBusinessSectorDto,
        BusinessSector,
      );
      createMap<BusinessSector, ReadBusinessSectorDto>(
        mapper,
        BusinessSector,
        ReadBusinessSectorDto,
      );
      createMap<Activity, ReadActivityDto>(mapper, Activity, ReadActivityDto);
      createMap<CreateActivityDto, Activity>(mapper, CreateActivityDto, Activity);
    };
  }
}
