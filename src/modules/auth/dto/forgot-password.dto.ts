import { RequiredString } from '@app/shared/openApi/required-string.docs';
import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';

export class ForgotPasswordDto {
  @AutoMap()
  @RequiredString('email')
  @ApiProperty({
    type: String,
    required: true,
    example: 'john.doe@gmail.com',
  })
  email: string;
}
