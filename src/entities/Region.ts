import { BaseEntity } from '@app/entities/BaseEntity';
import { Country } from '@app/entities/Country';
import { Tender } from '@app/entities/Tender';
import { AutoMap } from '@automapper/classes';
import { Column, Entity, ManyToOne, OneToMany } from 'typeorm';

@Entity()
export class Region extends BaseEntity {
  @Column('varchar', { nullable: false })
  @AutoMap()
  name: string;

  @Column('varchar', { nullable: false })
  @AutoMap()
  zipCode: number;

  @OneToMany(() => Tender, (Tender) => Tender.region)
  @AutoMap(() => [Tender])
  publishedOffers: Tender[];

  @ManyToOne(() => Country, (country) => country.regions, {
    nullable: true,
  })
  @AutoMap(() => Country)
  country: Country;
}
