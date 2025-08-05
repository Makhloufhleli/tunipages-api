import { BusinessSectorController } from '@app/modules/business-sector/business-sector.controller';
import { BusinessSectorProviders } from '@app/modules/business-sector/business-sector.providers';
import { Module } from '@nestjs/common';

@Module({
  controllers: [BusinessSectorController],
  providers: [...BusinessSectorProviders],
  exports: [...BusinessSectorProviders],
})
export class BusinessSectorModule {}
