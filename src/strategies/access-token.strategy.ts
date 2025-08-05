import { environmentConstants } from '@app/constants/environment.constants';
import { DEVICE_SERVICE, IDeviceService } from '@app/modules/device/device.service.interface';
import { IJwtPayload } from '@app/shared/jwt/jwt.payload';
import { Inject, Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

@Injectable()
export class AccessTokenStrategy extends PassportStrategy(Strategy, 'jwt') {
  constructor(
    private readonly configService: ConfigService,
    @Inject(DEVICE_SERVICE) private readonly deviceService: IDeviceService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: configService.get<string>(environmentConstants.environment.ACCESS_TOKEN_SECRET),
    });
  }

  async validate(payload: IJwtPayload) {
    return payload;
  }
}
