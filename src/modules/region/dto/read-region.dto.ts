import { CommonReadDto } from '@app/shared/dto/common-read.dto';
import { AutoMap } from '@automapper/classes';

export class ReadRegionDto extends CommonReadDto {
  @AutoMap()
  id: number;

  @AutoMap()
  name: string;

  @AutoMap()
  zipCode: number;
}
