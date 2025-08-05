import { Device } from '@app/entities/Device';
import { DeviceProviders } from '@app/modules/device/device.providers';
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Device])],
  providers: [...DeviceProviders],
  exports: [...DeviceProviders],
})
export class DeviceModule {}
