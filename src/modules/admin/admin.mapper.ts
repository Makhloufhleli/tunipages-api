/* eslint-disable @typescript-eslint/no-unnecessary-condition */
import { Admin } from '@app/entities/Admin';
import { CreateAdminDto } from '@app/modules/admin/dto/create-admin.dto';
import { ReadAdminDto } from '@app/modules/admin/dto/read-admin.dto';
import type { MappingProfile } from '@automapper/core';
import { createMap, Mapper } from '@automapper/core';
import { AutomapperProfile, InjectMapper } from '@automapper/nestjs';
import { Injectable } from '@nestjs/common';

@Injectable()
export class AdminMapper extends AutomapperProfile {
  constructor(@InjectMapper() mapper: Mapper) {
    super(mapper);
  }

  override get profile(): MappingProfile {
    return (mapper: Mapper) => {
      createMap<CreateAdminDto, Admin>(mapper, CreateAdminDto, Admin);
      createMap<Admin, ReadAdminDto>(mapper, Admin, ReadAdminDto);
    };
  }
}
