import { environmentConstants } from '@app/constants/environment.constants';
import { TryCatch } from '@app/decorators/try-catch.decorator';
import { ClaimerType } from '@app/enums/ClaimerType';
import { AuthResponseDto } from '@app/modules/auth/dto/auth-response.dto';
import { DEVICE_SERVICE, IDeviceService } from '@app/modules/device/device.service.interface';
import { IJwtService } from '@app/modules/jwt/jwt.service.interface.ts';
import { IUserService, USER_SERVICE } from '@app/modules/user/user.service.interface';
import { IJwtPayload } from '@app/shared/jwt/jwt.payload';
import { Tokens } from '@app/shared/jwt/jwt.tokens';
import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class JwtServiceImpl implements IJwtService {
  constructor(
    @Inject(USER_SERVICE) private userService: IUserService,
    @Inject(DEVICE_SERVICE) private sessionService: IDeviceService,
    private jwtService: JwtService,
    private configService: ConfigService,
  ) {}

  async signResetPasswordToken(
    userId: number,
    email: string,
    claimerType: ClaimerType,
  ): Promise<string> {
    const payload = {
      sub: userId,
      email: email,
      claimerType,
      isRefresh: false,
    };
    const token = await this.jwtService.signAsync(payload, {
      secret: this.configService.get<string>(
        environmentConstants.environment.RESET_PASSWORD_TOKEN_SECRET,
      ),
      expiresIn: this.configService.get<number>(
        environmentConstants.environment.RESET_PASSWORD_TOKEN_EXPIRATION_TIME,
      ),
    });

    return token;
  }

  verifyResetPasswordToken(token: string): Promise<IJwtPayload> {
    return this.jwtService.verifyAsync(token, {
      secret: this.configService.get<string>(
        environmentConstants.environment.RESET_PASSWORD_TOKEN_SECRET,
      ),
    });
  }

  @TryCatch()
  async decodeJwt(token: string): Promise<IJwtPayload> {
    return (await this.jwtService.decode(token)) as IJwtPayload;
  }

  async signTokens(userId: number, email: string, claimerType: ClaimerType): Promise<Tokens> {
    const jwtPayload: IJwtPayload = {
      sub: userId,
      email: email,
      claimerType,
    };
    const [accessToken, refreshToken] = await Promise.all([
      this.jwtService.signAsync(
        { ...jwtPayload, isRefresh: false },
        {
          secret: this.configService.get<string>(
            environmentConstants.environment.ACCESS_TOKEN_SECRET,
          ),
          expiresIn: this.configService.get<string>(
            environmentConstants.environment.ACCESS_TOKEN_TIME_TO_LIVE,
          ),
        },
      ),
      this.jwtService.signAsync(
        { ...jwtPayload, isRefresh: true },
        {
          secret: this.configService.get<string>(
            environmentConstants.environment.REFRESH_TOKEN_SECRET,
          ),
          expiresIn: this.configService.get<string>(
            environmentConstants.environment.REFRESH_TOKEN_TIME_TO_LIVE,
          ),
        },
      ),
    ]);

    return {
      accessToken,
      refreshToken,
      accessTokenExpirationTime: this.jwtService.decode(accessToken)['exp'],
      refreshTokenExpirationTime: this.jwtService.decode(refreshToken)['exp'],
    };
  }

  async refreshTokens(
    userId: number,
    userAgent: string,
    refreshToken: string,
    claimerType: ClaimerType,
  ): Promise<AuthResponseDto> {
    // Check if the user exists by the given id
    const isRegistered = await this.userService.isIdExists(userId);
    if (!isRegistered) {
      throw new UnauthorizedException('Unauthorized');
    }
    // Check if the user have a valid device(device not expired and token not null)
    if (!(await this.sessionService.isValidDevice(userId, userAgent))) {
      throw new UnauthorizedException('Token expired or invalid');
    }
    // Get device to update token
    const device = await this.sessionService.getDeviceByUserIdAndUserAgent(userId, userAgent);
    // Check if the sent token is the same as the saved token with the device
    const tokensMatches = await bcrypt.compare(refreshToken, device.refreshToken);
    if (!tokensMatches) {
      throw new UnauthorizedException('Invalid token');
    }

    if ((await this.jwtService.decode(refreshToken)['exp']) < Date.now() / 1000) {
      await this.sessionService.expireDevice(device.id);
      throw new UnauthorizedException('Device expired');
    }

    // Generate new access and refresh tokens
    const tokens = await this.signTokens(userId, device.user.email, claimerType);
    const refreshedTokens: Tokens = {
      ...tokens,
      refreshToken: refreshToken,
    };

    return refreshedTokens;
  }
}
