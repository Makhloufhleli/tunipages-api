import { TryCatch } from '@app/decorators/try-catch.decorator';
import { Admin } from '@app/entities/Admin';
import { Client } from '@app/entities/Client';
import { User } from '@app/entities/User';
import { IUserRepository, USER_REPOSITORY } from '@app/modules/user/user.repository.interfaces';
import { IUserService } from '@app/modules/user/user.service.interface';
import { BadRequestException, ConflictException, Inject, Injectable } from '@nestjs/common';

@Injectable()
export class UserService implements IUserService {
  constructor(
    @Inject(USER_REPOSITORY)
    private userRepository: IUserRepository,
  ) {}

  @TryCatch()
  async createAdmin(admin: Admin): Promise<Admin> {
    if (await this.userRepository.isEmailExists(admin.email)) {
      throw new ConflictException('Email already exists');
    }
    return await this.userRepository.createAdmin(admin);
  }

  @TryCatch()
  async createClient(client: Client): Promise<Client> {
    if (await this.userRepository.isEmailExists(client.email)) {
      throw new ConflictException('Email already exists');
    }
    return await this.userRepository.createClient(client);
  }

  async restoreUser(id: number): Promise<boolean> {
    return await this.userRepository.restoreUser(id);
  }
  async isUsernameExists(username: string): Promise<boolean> {
    return await this.userRepository.isUsernameExists(username);
  }
  async isEmailExists(email: string): Promise<boolean> {
    return await this.userRepository.isEmailExists(email);
  }
  async isIdExists(id: number): Promise<boolean> {
    return await this.userRepository.isIdExists(id);
  }

  async getUserByEmail(email: string): Promise<User> {
    return await this.userRepository.getUserByEmail(email);
  }

  async getUserByUsername(username: string): Promise<User> {
    return await this.userRepository.getUserByUsername(username);
  }

  async getUserById(id: number): Promise<User> {
    if (!(await this.userRepository.isIdExists(id))) {
      throw new BadRequestException('No user found with this id');
    }
    return await this.userRepository.getUserById(id);
  }

  async updateUser(id: number, user: User): Promise<User> {
    if (!(await this.userRepository.isIdExists(id))) {
      throw new BadRequestException('User does not exist');
    }
    const updatedUser: User = Object.assign(new User(), user);
    await this.userRepository.updateUser(id, updatedUser);
    return await this.getUserById(id);
  }

  async deleteUser(id: number): Promise<boolean> {
    if (!(await this.userRepository.isIdExists(id))) {
      throw new BadRequestException('User does not exist');
    }
    return this.userRepository.deleteUser(id);
  }
}
