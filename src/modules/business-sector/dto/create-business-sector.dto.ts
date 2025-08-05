import { CreateActivityDto } from '@app/modules/activity/dto/create-activity.dto';
import { RequiredString } from '@app/shared/openApi/required-string.docs';
import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { ArrayNotEmpty, IsArray, ValidateNested } from 'class-validator';

export class CreateBusinessSectorDto {
  @RequiredString('name')
  @ApiProperty({
    type: String,
    example: 'Agriculture',
  })
  @AutoMap()
  name: string;

  @ApiProperty({
    type: [CreateActivityDto],
    example: [
      {
        name: 'Agricultural equipment',
      },
      {
        name: 'agricultural products and services',
      },
    ],
  })
  @ArrayNotEmpty()
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => CreateActivityDto)
  @AutoMap(() => [CreateActivityDto])
  activities: CreateActivityDto[];
}
