import { Admin } from '@app/entities/Admin';
import { Client } from '@app/entities/Client';
import { User } from '@app/entities/User';

export const USER_SERVICE = Symbol('USER_SERVICE');
export interface IUserService {
  createAdmin(admin: Admin): Promise<Admin>;
  createClient(client: Client): Promise<Client>;
  updateUser(id: number, user: User): Promise<User>;
  getUserByUsername(username: string): Promise<User>;
  getUserByEmail(email: string): Promise<User>;
  getUserById(id: number): Promise<User>;
  deleteUser(id: number): Promise<boolean>;
  restoreUser(id: number): Promise<boolean>;
  isUsernameExists(username: string): Promise<boolean>;
  isEmailExists(email: string): Promise<boolean>;
  isIdExists(id: number): Promise<boolean>;
}
