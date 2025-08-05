import { Agency } from '@app/entities/Agency';
import { BaseEntity } from '@app/entities/BaseEntity';
import { Region } from '@app/entities/Region';
import { AutoMap } from '@automapper/classes';
import { Type } from 'class-transformer';
import { Column, Entity, OneToMany, OneToOne } from 'typeorm';

@Entity()
export class Country extends BaseEntity {
  @Column('varchar', {
    nullable: false,
    unique: true,
  })
  @AutoMap()
  name: string;

  @OneToMany(() => Region, (region) => region.country, { cascade: true })
  @AutoMap(() => [Region])
  @Type(() => Region)
  regions: Region[];

  @OneToOne(() => Agency, (agency) => agency.country)
  agency: Agency;
}
