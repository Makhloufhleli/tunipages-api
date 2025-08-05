import { Device } from '@app/entities/Device';
import {
  DEVICE_REPOSITORY,
  IDeviceRepository,
} from '@app/modules/device/device.repository.interface';
import { IDeviceService } from '@app/modules/device/device.service.interface';
import { Inject, Logger } from '@nestjs/common';

export class DeviceService implements IDeviceService {
  constructor(@Inject(DEVICE_REPOSITORY) private readonly DeviceRepository: IDeviceRepository) {}

  async createDevice(device: Device): Promise<Device> {
    try {
      return await this.DeviceRepository.createDevice(device);
    } catch (error) {
      Logger.error(error, DeviceService.name);
      throw error;
    }
  }
  async updateDevice(id: number, refreshToken: string): Promise<Device> {
    try {
      return await this.DeviceRepository.updateDevice(id, refreshToken);
    } catch (error) {
      Logger.error(error, DeviceService.name);
      throw error;
    }
  }
  async getDeviceByUserIdAndUserAgent(userId: number, userAgent: string): Promise<Device> {
    try {
      return await this.DeviceRepository.getDeviceByUserIdAndUserAgent(userId, userAgent);
    } catch (error) {
      Logger.error(error, DeviceService.name);
      throw error;
    }
  }
  async expireDevice(id: number): Promise<boolean> {
    try {
      return await this.DeviceRepository.expireDevice(id);
    } catch (error) {
      Logger.error(error, DeviceService.name);
      throw error;
    }
  }
  async isAlreadyHaveDevice(userId: number, userAgent: string): Promise<boolean> {
    try {
      return await this.DeviceRepository.isAlreadyHaveDevice(userId, userAgent);
    } catch (error) {
      Logger.error(error, DeviceService.name);
      throw error;
    }
  }
  async isValidDevice(userId: number, userAgent: string): Promise<boolean> {
    try {
      return await this.DeviceRepository.isValidDevice(userId, userAgent);
    } catch (error) {
      Logger.error(error, DeviceService.name);
      throw error;
    }
  }
  async expireDeviceByUserAgent(userId: number, userAgent: string): Promise<boolean> {
    try {
      return await this.DeviceRepository.expireDeviceByUserAgent(userId, userAgent);
    } catch (error) {
      Logger.error(error, DeviceService.name);
      throw error;
    }
  }
  async expireDeviceById(idDevice: number): Promise<boolean> {
    try {
      return await this.DeviceRepository.expireDeviceById(idDevice);
    } catch (error) {
      Logger.error(error, DeviceService.name);
      throw error;
    }
  }
}
