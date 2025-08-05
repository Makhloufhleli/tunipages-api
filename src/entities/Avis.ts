import { BaseEntity } from '@app/entities/BaseEntity';
import { Tender } from '@app/entities/Tender';
import { Column, Entity, OneToMany } from 'typeorm';

@Entity()
export class Avis extends BaseEntity {
  @Column('varchar', { length: 255 })
  name: string;

  @OneToMany(() => Tender, (Tender) => Tender.avis)
  Tenders: Tender[];
}
