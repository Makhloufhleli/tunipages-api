import { RegionController } from '@app/modules/region/region.controller';
import { regionProviders } from '@app/modules/region/region.providers';
import { Module } from '@nestjs/common';

@Module({
  imports: [],
  controllers: [RegionController],
  providers: [...regionProviders],
  exports: [...regionProviders],
})
export class RegionModule {}
