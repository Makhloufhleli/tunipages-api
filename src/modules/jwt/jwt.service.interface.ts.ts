import { ClaimerType } from '@app/enums/ClaimerType';
import { AuthResponseDto } from '@app/modules/auth/dto/auth-response.dto';
import { IJwtPayload } from '@app/shared/jwt/jwt.payload';
import { Tokens } from '@app/shared/jwt/jwt.tokens';

export const JWT_SERVICE = Symbol('JWT_SERVICE');
export interface IJwtService {
  signTokens(userId: number, email: string, claimerType: ClaimerType): Promise<Tokens>;
  refreshTokens(
    userId: number,
    userAgent: string,
    refreshToken: string,
    claimerType: ClaimerType,
  ): Promise<AuthResponseDto>;
  decodeJwt(token: string): Promise<IJwtPayload>;
  signResetPasswordToken(userId: number, email: string, claimerType: ClaimerType): Promise<string>;
  verifyResetPasswordToken(token: string): Promise<IJwtPayload>;
}
