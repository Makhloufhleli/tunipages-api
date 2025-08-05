import { Admin } from '@app/entities/Admin';
import { PermissionAbilities } from '@app/entities/PermissionAbilities';
import { UserPermission } from '@app/entities/UserPermission';
import { Column, Entity, JoinColumn, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Permission {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('varchar')
  name: string;

  @Column('varchar')
  description: string;

  @OneToMany(() => Admin, (admin) => admin.permissions)
  @JoinColumn({ referencedColumnName: 'permissionId' })
  users: UserPermission[];

  @OneToMany(() => PermissionAbilities, (permissionAbilities) => permissionAbilities.ability)
  abilities: PermissionAbilities[];
}
