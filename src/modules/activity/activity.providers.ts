import { ACTIVITY_REPOSITORY } from '@app/modules/activity/activity-repository.interface';
import { ACTIVITY_SERVICE } from '@app/modules/activity/activity-service.interface';
import { ActivityMapper } from '@app/modules/activity/activity.mapper';
import { ActivityRepository } from '@app/modules/activity/activity.repository';
import { ActivityService } from '@app/modules/activity/activity.service';
import { Provider } from '@nestjs/common';
export const ActivityProviders: Provider[] = [
  { provide: ACTIVITY_REPOSITORY, useClass: ActivityRepository },
  { provide: ACTIVITY_SERVICE, useClass: ActivityService },
  ActivityMapper,
];
