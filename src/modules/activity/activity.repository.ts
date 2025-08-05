import { TryCatch } from '@app/decorators/try-catch.decorator';
import { Activity } from '@app/entities/Activity';
import { IActivityRepository } from '@app/modules/activity/activity-repository.interface';
import { BaseRepository } from '@app/shared/base.repository';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';
import { DataSource } from 'typeorm';

export class ActivityRepository extends BaseRepository<Activity> implements IActivityRepository {
  constructor(private readonly dataSource: DataSource) {
    super(Activity, dataSource);
  }
  @TryCatch()
  async createActivity(activity: Activity): Promise<Activity> {
    return await this.save(activity);
  }

  @TryCatch()
  async paginateActivities(params: PaginationParamsDto): Promise<PaginationResponseDto<Activity>> {
    const queryBuilder = await this.createQueryBuilder('activity');
    return await this.paginate(queryBuilder, params, 'activity');
  }
}
