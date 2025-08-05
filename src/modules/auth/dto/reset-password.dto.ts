import { PASSWORD_REGEX } from '@app/constants/Constants';
import { Match } from '@app/decorators/password-matches.decorator';
import { RequiredString } from '@app/shared/openApi/required-string.docs';
import { ApiProperty } from '@nestjs/swagger';
import { Matches } from 'class-validator';

export class ResetPasswordDto {
  @RequiredString('password')
  @ApiProperty({
    minLength: 8,
    maxLength: 20,
    example: 'Pa$sw0rd',
  })
  @Matches(PASSWORD_REGEX, { message: 'Password is too weak' })
  password: string;

  @RequiredString('passwordConfirmation')
  @Match('password', { message: 'Passwords do not match' })
  @ApiProperty({
    minLength: 8,
    maxLength: 20,
    example: 'Pa$sw0rd',
  })
  passwordConfirmation: string;

  @RequiredString('token')
  @ApiProperty({
    example: 'g6st8ghs6t8h7s64r8h4',
  })
  token: string;
}
