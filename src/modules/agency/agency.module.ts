import { AgencyProviders } from '@app/modules/agency/agency.providers';
import { Module } from '@nestjs/common';

@Module({
  controllers: [],
  providers: AgencyProviders,
  exports: AgencyProviders,
})
export class AgencyModule {}
