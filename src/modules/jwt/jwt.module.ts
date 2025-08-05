import { DeviceModule } from '@app/modules/device/device.module';
import { JwtProviders } from '@app/modules/jwt/jwt.providers';
import { UserModule } from '@app/modules/user/user.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [DeviceModule, UserModule],
  providers: [...JwtProviders],
  exports: [...JwtProviders],
})
export class JwtModule {}
