import { AuthResponseDto } from '@app/modules/auth/dto/auth-response.dto';
import { ForgotPasswordResponseDto } from '@app/modules/auth/dto/forgot-password-response.dto';
import { ForgotPasswordDto } from '@app/modules/auth/dto/forgot-password.dto';
import { LoginDto } from '@app/modules/auth/dto/login.dto';
import { RefreshTokenDto } from '@app/modules/auth/dto/refresh-token.dto';
import { ResetPasswordResponseDto } from '@app/modules/auth/dto/reset-password-response.dto';
import { ResetPasswordDto } from '@app/modules/auth/dto/reset-password.dto';

export const AUTH_SERVICE = Symbol('AUTH_SERVICE');
export interface IAuthService {
  generatePassword(): Promise<string>;
  login(LoginDto: LoginDto): Promise<AuthResponseDto>;
  logout(userId: number, userAgent: string): Promise<boolean>;
  refresh(
    userId: number,
    userAgent: string,
    refreshTokenDto: RefreshTokenDto,
  ): Promise<AuthResponseDto>;
  sendForgotPasswordEmail(forgotPasswordDto: ForgotPasswordDto): Promise<ForgotPasswordResponseDto>;
  resetPassword(resetPasswordDto: ResetPasswordDto): Promise<ResetPasswordResponseDto>;
}
