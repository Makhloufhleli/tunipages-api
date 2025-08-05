import { RequiredString } from '@app/shared/openApi/required-string.docs';
import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRegionWithCountryDto {
  @RequiredString('name')
  @ApiProperty({
    type: String,
    example: 'Monastir',
  })
  @AutoMap()
  name: string;

  @ApiProperty({
    type: [Number],
    description: 'The countries of the region',
  })
  @AutoMap()
  countries: number[];
}
