import { AutoMap } from '@automapper/classes';

export class ForgotPasswordResponseDto {
  @AutoMap()
  message: string;
}
