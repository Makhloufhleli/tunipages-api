import { Gender } from '@app/enums';
import { RequiredString } from '@app/shared/openApi/required-string.docs';
import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsOptional } from 'class-validator';

export class CreateUserDto {
  @RequiredString('firstName')
  @ApiProperty({ example: 'John' })
  @AutoMap()
  firstName: string;

  @RequiredString('lastName')
  @ApiProperty({ example: 'Doe' })
  @AutoMap()
  lastName: string;

  @ApiProperty({
    enum: Gender,
    name: 'gender',
    example: 'male',
  })
  @IsEnum(Gender, { message: `gender must bee one of ${[Gender]}` })
  @AutoMap()
  gender: Gender;

  @RequiredString('email')
  @IsEmail({}, { message: 'email must be a valid email' })
  @ApiProperty({ example: 'John@email.com' })
  @AutoMap()
  email: string;

  @RequiredString('address')
  @ApiProperty({ example: '9049 Manchester Road London' })
  @AutoMap()
  address: string;

  @ApiProperty({
    type: String,
    example: 'default-avatar.png',
    default: 'default-avatar.png',
  })
  @IsOptional()
  @AutoMap()
  avatar: string;
}
