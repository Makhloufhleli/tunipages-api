import { Admin } from '@app/entities/Admin';
import { Permission } from '@app/entities/Permission';
import { Entity, ManyToOne, PrimaryColumn } from 'typeorm';

@Entity()
export class UserPermission {
  @PrimaryColumn()
  permissionId: number;

  @PrimaryColumn()
  userId: number;

  @ManyToOne(() => Permission, (permission) => permission.users)
  permission: Permission;

  @ManyToOne(() => Admin, (admin) => admin.permissions)
  user: Admin;
}
