import { Constants, PASSWORD_REGEX } from '@app/constants/Constants';
import { UserAgentDto } from '@app/modules/auth/dto/user-agent.dto';
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsOptional, IsString, Matches } from 'class-validator';

export class LoginDto {
  @ApiProperty({
    default: Constants.EMPTY_STRING,
    example: 'makhlouf.hleli@gmail.com',
  })
  @IsEmail({}, { message: 'Email is not valid' })
  @IsNotEmpty({ message: 'Email is required' })
  email!: string;

  @ApiProperty({
    minimum: Constants.PASSWORD_MIN_LENGTH,
    default: Constants.EMPTY_STRING,
    example: 'A*C6qHw5',
  })
  @IsString({ message: 'Password should be a string' })
  @Matches(PASSWORD_REGEX, {
    message:
      'Password should contains at least one character uppercase, one character lowercase, one number and one special character and one number',
  })
  password!: string;

  @IsOptional()
  values: UserAgentDto;
}
