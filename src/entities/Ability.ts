import { PermissionAbilities } from '@app/entities/PermissionAbilities';
import { AppActions } from '@app/enums/AppActions';
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Ability {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('enum', {
    enum: AppActions,
    nullable: false,
    default: AppActions.READ,
  })
  action: AppActions;

  @Column()
  subjectName: string;

  @Column()
  label: string;

  @OneToMany(() => PermissionAbilities, (permission) => permission.ability)
  access: PermissionAbilities[];
}
