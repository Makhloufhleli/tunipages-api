import { Agency } from '@app/entities/Agency';
import { BaseEntity } from '@app/entities/BaseEntity';
import { Column, Entity, OneToMany } from 'typeorm';

@Entity()
export class Currency extends BaseEntity {
  @Column('varchar', { length: 255 })
  code: string;

  @Column('varchar', { length: 255 })
  name: string;

  @Column('varchar', { length: 255 })
  symbol: string;

  @OneToMany(() => Agency, (agency) => agency.currency)
  agencies: Agency[];
}
