import { Agency } from '@app/entities/Agency';

export const AGENCY_SERVICE = Symbol('AGENCY_SERVICE');
export interface IAgencyService {
  createAgency(agency: Agency): Promise<Agency>;
}
