import { Agency } from '@app/entities/Agency';
import { IAgencyService } from '@app/modules/agency/interfaces/agency-service.interface';

export class AgencyService implements IAgencyService {
  createAgency(agency: Agency): Promise<Agency> {
    throw new Error('Method not implemented.');
  }
}
