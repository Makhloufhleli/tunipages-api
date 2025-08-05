import { Device } from '@app/entities/Device';

export const DEVICE_SERVICE = Symbol('DEVICE_SERVICE');
export interface IDeviceService {
  createDevice(device: Device): Promise<Device>;
  updateDevice(id: number, refreshToken: string): Promise<Device>;
  getDeviceByUserIdAndUserAgent(userId: number, userAgent: string): Promise<Device>;
  expireDevice(id: number): Promise<boolean>;
  isAlreadyHaveDevice(userId: number, userAgent: string): Promise<boolean>;
  isValidDevice(userId: number, userAgent: string): Promise<boolean>;
  expireDeviceByUserAgent(userId: number, userAgent: string): Promise<boolean>;
  expireDeviceById(idDevice: number): Promise<boolean>;
}
