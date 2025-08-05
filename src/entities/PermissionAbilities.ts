import { Ability } from '@app/entities/Ability';
import { Permission } from '@app/entities/Permission';
import { Entity, ManyToOne, PrimaryColumn } from 'typeorm';

@Entity()
export class PermissionAbilities {
  @PrimaryColumn()
  permissionId: number;

  @PrimaryColumn()
  abilityId: number;

  @ManyToOne(() => Permission, (permission) => permission.abilities)
  permission: Permission;

  @ManyToOne(() => Ability, (ability) => ability.access)
  ability: Ability;
}
