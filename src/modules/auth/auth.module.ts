import { AuthController } from '@app/modules/auth/auth.controller';
import { AuthProviders } from '@app/modules/auth/auth.providers';
import { DeviceModule } from '@app/modules/device/device.module';
import { JwtModule } from '@app/modules/jwt/jwt.module';
import { UserModule } from '@app/modules/user/user.module';
import { Module } from '@nestjs/common';

@Module({
  imports: [UserModule, JwtModule, DeviceModule],
  controllers: [AuthController],
  providers: [...AuthProviders],
  exports: [...AuthProviders],
})
export class AuthModule {}
