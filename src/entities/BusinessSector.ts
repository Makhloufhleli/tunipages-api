import { Activity } from '@app/entities/Activity';
import { BaseEntity } from '@app/entities/BaseEntity';
import { ClientBusinessSectors } from '@app/entities/ClientBusinessSectors';
import { AutoMap } from '@automapper/classes';
import { Column, Entity, JoinColumn, OneToMany } from 'typeorm';

@Entity()
export class BusinessSector extends BaseEntity {
  @Column('varchar', {
    nullable: false,
  })
  @AutoMap()
  name: string;

  @OneToMany(() => Activity, (activity) => activity.sector, {
    cascade: true,
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE',
  })
  @AutoMap(() => Activity)
  activities: Activity[];

  @OneToMany(() => ClientBusinessSectors, (businessSector) => businessSector.sector)
  @JoinColumn({ referencedColumnName: 'sectorId' })
  users: ClientBusinessSectors[];
}
