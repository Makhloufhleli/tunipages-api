import { DeviceRepository } from '@app/modules/device/device.repository';
import { DEVICE_REPOSITORY } from '@app/modules/device/device.repository.interface';
import { DeviceService } from '@app/modules/device/device.service';
import { DEVICE_SERVICE } from '@app/modules/device/device.service.interface';
import { Provider } from '@nestjs/common';

export const DeviceProviders: Provider[] = [
  { provide: DEVICE_REPOSITORY, useClass: DeviceRepository },
  { provide: DEVICE_SERVICE, useClass: DeviceService },
];
