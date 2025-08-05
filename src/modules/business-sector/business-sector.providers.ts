import { BUSINESS_SECTOR_REPOSITORY } from '@app/modules/business-sector/business-sector-repository.interface';
import { BUSINESS_SECTOR_SERVICE } from '@app/modules/business-sector/business-sector-service.interface';
import { BusinessSectorMapper } from '@app/modules/business-sector/business-sector.mapper';
import { BusinessSectorRepository } from '@app/modules/business-sector/business-sector.repository';
import { BusinessSectorService } from '@app/modules/business-sector/business-sector.service';
import { Provider } from '@nestjs/common';
export const BusinessSectorProviders: Provider[] = [
  { provide: BUSINESS_SECTOR_REPOSITORY, useClass: BusinessSectorRepository },
  { provide: BUSINESS_SECTOR_SERVICE, useClass: BusinessSectorService },
  BusinessSectorMapper,
];
