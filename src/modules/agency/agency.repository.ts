import { Agency } from '@app/entities/Agency';
import { IAgencyRepository } from '@app/modules/agency/interfaces/agency-repository.interface';
import { BaseRepository } from '@app/shared/base.repository';
import { DataSource } from 'typeorm';

export class AgencyRepository extends BaseRepository<Agency> implements IAgencyRepository {
  constructor(private readonly dataSource: DataSource) {
    super(Agency, dataSource);
  }

  async createAgency(agency: Agency): Promise<Agency> {
    return await this.save(agency);
  }
}
