import { TryCatch } from '@app/decorators/try-catch.decorator';
import { Admin } from '@app/entities/Admin';
import { Client } from '@app/entities/Client';
import { User } from '@app/entities/User';
import { IUserRepository } from '@app/modules/user/user.repository.interfaces';
import { BaseRepository } from '@app/shared/base.repository';
import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class UserRepository extends BaseRepository<User> implements IUserRepository {
  constructor(private dataSource: DataSource) {
    super(User, dataSource);
  }

  @TryCatch()
  async createAdmin(admin: Admin): Promise<Admin> {
    return await this.save(admin);
  }

  @TryCatch()
  async createClient(client: Client): Promise<Client> {
    return await this.save(client);
  }

  async updateUser(id: number, user: User): Promise<boolean> {
    return (
      (await this.createQueryBuilder('user').update().set(user).where('id = :id', { id }).execute())
        .affected > 0
    );
  }

  async getUserByUsername(username: string): Promise<User> {
    return await this.createQueryBuilder('user')
      .where('user.username = :username', { username })
      .getOne();
  }

  async getUserByEmail(email: string): Promise<User> {
    return await this.createQueryBuilder('user').where('user.email = :email', { email }).getOne();
  }

  async getUserById(id: number): Promise<User> {
    return await this.createQueryBuilder('user').where('user.id = :id', { id }).getOne();
  }

  async deleteUser(id: number): Promise<boolean> {
    return (
      (await this.createQueryBuilder('user').softDelete().where('user.id = :id', { id }).execute())
        .affected > 0
    );
  }

  async restoreUser(id: number): Promise<boolean> {
    return (
      (
        await this.createQueryBuilder('user')
          .update()
          .set({ deletedAt: null })
          .where('user.id = :id', { id })
          .execute()
      ).affected > 0
    );
  }

  async isUsernameExists(username: string): Promise<boolean> {
    return (
      (await this.createQueryBuilder('user')
        .where('user.username = :username', { username })
        .getCount()) > 0
    );
  }

  async isEmailExists(email: string): Promise<boolean> {
    return (
      (await this.createQueryBuilder('user').where('user.email = :email', { email }).getCount()) > 0
    );
  }

  async isIdExists(id: number): Promise<boolean> {
    return (
      (await this.createQueryBuilder('user')
        .withDeleted()
        .where('user.id = :id', { id })
        .getCount()) > 0
    );
  }
}
