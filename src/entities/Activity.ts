import { BaseEntity } from '@app/entities/BaseEntity';
import { BusinessSector } from '@app/entities/BusinessSector';
import { Tender } from '@app/entities/Tender';
import { AutoMap } from '@automapper/classes';
import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';

@Entity()
export class Activity extends BaseEntity {
  @Column('varchar', {
    nullable: false,
  })
  @AutoMap()
  name: string;

  @ManyToOne(() => BusinessSector, (sector) => sector.activities)
  sector: BusinessSector;

  @OneToMany(() => Tender, (Tender) => Tender.activity)
  Tenders: Tender[];
}
