import { DEVICE_SERVICE, IDeviceService } from '@app/modules/device/device.service.interface';
import { IJwtService, JWT_SERVICE } from '@app/modules/jwt/jwt.service.interface.ts';
import {
  ExecutionContext,
  Inject,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class AccessTokenGuard extends AuthGuard('jwt') {
  private readonly logger: Logger = new Logger(AccessTokenGuard.name);
  constructor(
    @Inject(DEVICE_SERVICE) private readonly deviceService: IDeviceService,
    @Inject(JWT_SERVICE) private readonly jwtService: IJwtService,
    private reflector: Reflector,
  ) {
    super();
  }
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();

    const isPublic = this.reflector.getAllAndOverride('isPublic', [
      context.getHandler(),
      context.getClass(),
    ]);
    if (isPublic) return true;

    const token = request.headers.authorization.split(' ')[1];
    const userAgent = request.headers['user-agent'];

    const decoded = await this.jwtService.decodeJwt(token);

    const device = await this.deviceService.getDeviceByUserIdAndUserAgent(decoded.sub, userAgent);
    if (!device || device.isExpired) {
      throw new UnauthorizedException(
        'Your session has expired. Please login again or refresh your token.',
      );
    }

    return super.canActivate(context) as Promise<boolean>;
  }
}
