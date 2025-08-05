/* eslint-disable @typescript-eslint/no-unnecessary-condition */
import { Activity } from '@app/entities/Activity';
import { CreateActivityDto } from '@app/modules/activity/dto/create-activity.dto';
import { ReadActivityDto } from '@app/modules/activity/dto/read-activity.dto';
import type { MappingProfile } from '@automapper/core';
import { createMap, Mapper } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';

@Injectable()
export class ActivityMapper extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  override get profile(): MappingProfile {
    return (mapper: Mapper) => {
      createMap<CreateActivityDto, Activity>(mapper, CreateActivityDto, Activity);
      createMap<Activity, ReadActivityDto>(mapper, Activity, ReadActivityDto);
    };
  }
}
