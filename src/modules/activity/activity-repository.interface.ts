import { Activity } from '@app/entities/Activity';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';

export const ACTIVITY_REPOSITORY = Symbol('ACTIVITY_REPOSITORY');
export interface IActivityRepository {
  createActivity(activity: Activity): Promise<Activity>;
  paginateActivities(params: PaginationParamsDto): Promise<PaginationResponseDto<Activity>>;
}
