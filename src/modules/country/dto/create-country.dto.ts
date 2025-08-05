import { CreateRegionDto } from '@app/modules/region/dto/create-region.dto';
import { RequiredString } from '@app/shared/openApi/required-string.docs';
import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { ArrayNotEmpty, IsArray, ValidateNested } from 'class-validator';

export class CreateCountryDto {
  @RequiredString('name')
  @ApiProperty({
    type: String,
    example: 'Tunisia',
  })
  @AutoMap()
  name: string;

  @ApiProperty({
    type: [CreateRegionDto],
    example: [
      {
        name: 'Monastir',
        zipCode: 5000,
      },
      {
        name: 'Sousse',
        zipCode: 4000,
      },
    ],
  })
  @ArrayNotEmpty()
  @IsArray()
  @ValidateNested({ each: true })
  @AutoMap(() => [CreateRegionDto])
  regions: CreateRegionDto[];
}
