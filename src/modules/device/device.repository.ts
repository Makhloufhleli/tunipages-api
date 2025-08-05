import { Device } from '@app/entities/Device';
import { IDeviceRepository } from '@app/modules/device/device.repository.interface';
import { BaseRepository } from '@app/shared/base.repository';
import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class DeviceRepository extends BaseRepository<Device> implements IDeviceRepository {
  constructor(private dataSource: DataSource) {
    super(Device, dataSource);
  }
  async createDevice(device: Device): Promise<Device> {
    return this.save(device);
  }
  async updateDevice(id: number, refreshToken: string): Promise<Device> {
    const queryBuilder = this.createQueryBuilder('device');
    await queryBuilder
      .update()
      .set({
        refreshToken: refreshToken,
        isExpired: false,
      })
      .where('device.id = :id', { id })
      .execute();
    return await queryBuilder.where('device.id = :id', { id }).getOne();
  }
  async getDeviceByUserIdAndUserAgent(userId: number, userAgent: string): Promise<Device> {
    return await this.createQueryBuilder('device')
      .leftJoinAndSelect('device.user', 'user')
      .where('user.id = :id', { id: userId })
      .andWhere('device.userAgent = :userAgent', { userAgent })
      .getOne();
  }
  async expireDevice(id: number): Promise<boolean> {
    return (
      (
        await this.createQueryBuilder('device')
          .update()
          .set({ isExpired: true })
          .where('device.id = :id', { id })
          .execute()
      ).affected > 0
    );
  }
  async isAlreadyHaveDevice(userId: number, userAgent: string): Promise<boolean> {
    return (
      (await this.createQueryBuilder('device')
        .leftJoinAndSelect('device.user', 'user')
        .where('user.id = :id', { id: userId })
        .andWhere('device.userAgent = :userAgent', { userAgent })
        .getCount()) > 0
    );
  }
  async isValidDevice(userId: number, userAgent: string): Promise<boolean> {
    return (
      (await this.createQueryBuilder('device')
        .leftJoinAndSelect('device.user', 'user')
        .where('user.id = :id', { id: userId })
        .andWhere('device.userAgent = :userAgent', { userAgent })
        .andWhere('device.isExpired = :isExpired', { isExpired: false })
        .getCount()) > 0
    );
  }
  async expireDeviceByUserAgent(userId: number, userAgent: string): Promise<boolean> {
    return (
      (
        await this.createQueryBuilder('device')
          .leftJoinAndSelect('device.user', 'user')
          .where('user.id = :id', { id: userId })
          .andWhere('device.userAgent = :userAgent', { userAgent })
          .update()
          .set({ isExpired: true })
          .execute()
      ).affected > 0
    );
  }
  async expireDeviceById(idDevice: number): Promise<boolean> {
    return (
      (
        await this.createQueryBuilder('device')
          .delete()
          .where('device.id = :id', { id: idDevice })
          .execute()
      ).affected > 0
    );
  }
}
