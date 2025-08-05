import { AutoMap } from '@automapper/classes';
import { IsNotEmpty } from 'class-validator';

export class CreateRegionDto {
  @AutoMap()
  @IsNotEmpty({ message: 'region name should not be empty' })
  name: string;

  @AutoMap()
  @IsNotEmpty({ message: 'zip code for region should not be empty' })
  zipCode: number;
}
