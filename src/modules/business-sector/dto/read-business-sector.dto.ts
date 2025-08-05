import { ReadActivityDto } from '@app/modules/activity/dto/read-activity.dto';
import { AutoMap } from '@automapper/classes';
import { Type } from 'class-transformer';

export class ReadBusinessSectorDto {
  @AutoMap()
  name: string;

  @Type(() => ReadActivityDto)
  @AutoMap(() => [ReadActivityDto])
  activities: ReadActivityDto[];
}
