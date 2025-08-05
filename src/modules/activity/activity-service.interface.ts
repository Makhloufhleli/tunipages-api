import { CreateActivityDto } from '@app/modules/activity/dto/create-activity.dto';
import { ReadActivityDto } from '@app/modules/activity/dto/read-activity.dto';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';

export const ACTIVITY_SERVICE = Symbol('ACTIVITY_SERVICE');
export interface IActivityService {
  createActivity(createActivityDto: CreateActivityDto): Promise<ReadActivityDto>;
  paginateActivities(params: PaginationParamsDto): Promise<PaginationResponseDto<ReadActivityDto>>;
}
