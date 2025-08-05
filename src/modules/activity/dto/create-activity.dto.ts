import { RequiredString } from '@app/shared/openApi/required-string.docs';
import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';

export class CreateActivityDto {
  @RequiredString('name')
  @ApiProperty({
    type: String,
    example: 'Agricultural equipment',
  })
  @AutoMap()
  name: string;
}
