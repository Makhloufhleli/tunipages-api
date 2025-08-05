import { TryCatch } from '@app/decorators/try-catch.decorator';
import { Activity } from '@app/entities/Activity';
import {
  ACTIVITY_REPOSITORY,
  IActivityRepository,
} from '@app/modules/activity/activity-repository.interface';
import { IActivityService } from '@app/modules/activity/activity-service.interface';
import { CreateActivityDto } from '@app/modules/activity/dto/create-activity.dto';
import { ReadActivityDto } from '@app/modules/activity/dto/read-activity.dto';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Inject } from '@nestjs/common';

export class ActivityService implements IActivityService {
  @Inject(ACTIVITY_REPOSITORY)
  private readonly activityRepository: IActivityRepository;

  @InjectMapper()
  private readonly classMapper: Mapper;

  @TryCatch()
  async createActivity(createActivityDto: CreateActivityDto): Promise<ReadActivityDto> {
    return await this.classMapper.mapAsync(
      await this.activityRepository.createActivity(
        await this.classMapper.mapAsync(createActivityDto, CreateActivityDto, Activity),
      ),
      Activity,
      ReadActivityDto,
    );
  }

  @TryCatch()
  async paginateActivities(
    params: PaginationParamsDto,
  ): Promise<PaginationResponseDto<ReadActivityDto>> {
    const data = await this.activityRepository.paginateActivities(params);
    const mappedResults = await this.classMapper.mapArrayAsync(
      data.results,
      Activity,
      ReadActivityDto,
    );
    return {
      ...data,
      results: mappedResults,
    };
  }
}
