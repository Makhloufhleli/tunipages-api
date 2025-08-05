import { ActivityProviders } from '@app/modules/activity/activity.providers';
import { Module } from '@nestjs/common';

@Module({
  providers: [...ActivityProviders],
  exports: [...ActivityProviders],
})
export class ActivityModule {}
