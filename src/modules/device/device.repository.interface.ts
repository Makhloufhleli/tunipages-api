import { Device } from '@app/entities/Device';

export const DEVICE_REPOSITORY = Symbol('DEVICE_REPOSITORY');

export interface IDeviceRepository {
  createDevice(device: Device): Promise<Device>;
  updateDevice(id: number, refreshToken: string): Promise<Device>;
  getDeviceByUserIdAndUserAgent(userId: number, userAgent: string): Promise<Device>;
  expireDevice(id: number): Promise<boolean>;
  isAlreadyHaveDevice(userId: number, userAgent: string): Promise<boolean>;
  isValidDevice(userId: number, userAgent: string): Promise<boolean>;
  expireDeviceByUserAgent(userId: number, userAgent: string): Promise<boolean>;
  expireDeviceById(idDevice: number): Promise<boolean>;
}
