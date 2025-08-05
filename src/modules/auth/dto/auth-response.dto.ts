import { User } from '@app/entities/User';
import { ApiProperty } from '@nestjs/swagger';

export class AuthResponseDto {
  @ApiProperty({ type: 'string' })
  accessToken: string;
  @ApiProperty({ type: 'string' })
  refreshToken: string;
  @ApiProperty({ type: 'number' })
  accessTokenExpirationTime: number;
  @ApiProperty({ type: 'number' })
  refreshTokenExpirationTime: number;
  @ApiProperty({ type: User })
  user?: User;
}
