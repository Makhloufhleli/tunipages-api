import { ReadRegionDto } from '@app/modules/region/dto/read-region.dto';
import { CommonReadDto } from '@app/shared/dto/common-read.dto';
import { AutoMap } from '@automapper/classes';
import { Type } from 'class-transformer';

export class ReadCountryDto extends CommonReadDto {
  @AutoMap()
  name: string;

  @AutoMap(() => [ReadRegionDto])
  @Type(() => ReadRegionDto)
  regions: ReadRegionDto[];
}
