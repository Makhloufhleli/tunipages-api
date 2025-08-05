import { Agency } from '@app/entities/Agency';
import { Permission } from '@app/entities/Permission';
import { User } from '@app/entities/User';
import { UserPermission } from '@app/entities/UserPermission';
import { ChildEntity, Column, JoinColumn, ManyToOne, OneToMany } from 'typeorm';

@ChildEntity()
export class Admin extends User {
  @Column({ nullable: false, default: false })
  isSUper: boolean;

  @ManyToOne(() => Agency, (agency) => agency.staff)
  agency: Agency;

  @OneToMany(() => Permission, (permission) => permission.users)
  @JoinColumn({ referencedColumnName: 'userId' })
  permissions: UserPermission[];
}
