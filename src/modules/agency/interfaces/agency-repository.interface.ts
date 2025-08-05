import { Agency } from '@app/entities/Agency';

export const AGENCY_REPOSITORY = Symbol('AGENCY_REPOSITORY');
export interface IAgencyRepository {
  createAgency(agency: Agency): Promise<Agency>;
}
