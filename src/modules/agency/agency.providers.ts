import { AgencyRepository } from '@app/modules/agency/agency.repository';
import { AgencyService } from '@app/modules/agency/agency.service';
import { AGENCY_REPOSITORY } from '@app/modules/agency/interfaces/agency-repository.interface';
import { AGENCY_SERVICE } from '@app/modules/agency/interfaces/agency-service.interface';
import { Provider } from '@nestjs/common';

export const AgencyProviders: Provider[] = [
  { provide: AGENCY_SERVICE, useClass: AgencyService },
  { provide: AGENCY_REPOSITORY, useClass: AgencyRepository },
];
