import { DEVICE_SERVICE, IDeviceService } from '@app/modules/device/device.service.interface';
import { IJwtService, JWT_SERVICE } from '@app/modules/jwt/jwt.service.interface.ts';
import { CanActivate, ExecutionContext, Inject, Logger } from '@nestjs/common';
import { Reflector } from '@nestjs/core';

export class SessionGuard implements CanActivate {
  constructor(
    @Inject(DEVICE_SERVICE) private readonly deviceService: IDeviceService,
    @Inject(JWT_SERVICE) private readonly jwtService: IJwtService,
    private reflector: Reflector,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    const token = request.headers.authorization;
    const userAgent = request.headers['user-agent'];

    const decoded = await this.jwtService.decodeJwt(token);

    if (!decoded) {
      return false;
    }

    const device = await this.deviceService.getDeviceByUserIdAndUserAgent(decoded.sub, userAgent);
    Logger.verbose(`Device: ${JSON.stringify(device)}`);
    if (!device || device.isExpired) {
      return false;
    }

    request.device = device;

    return true;
  }
}
