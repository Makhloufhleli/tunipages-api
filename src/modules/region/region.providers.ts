import { REGION_REPOSITORY } from '@app/modules/region/interfaces/region-repository.interface';
import { REGION_SERVICE } from '@app/modules/region/interfaces/region-service.interface';
import { RegionMapper } from '@app/modules/region/region.mapper';
import { RegionRepository } from '@app/modules/region/region.repository';
import { RegionService } from '@app/modules/region/region.service';
import { Provider } from '@nestjs/common';

export const regionProviders: Provider[] = [
  { provide: REGION_REPOSITORY, useClass: RegionRepository },
  { provide: REGION_SERVICE, useClass: RegionService },
  RegionMapper,
];
