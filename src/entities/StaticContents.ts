import { BaseEntity } from '@app/entities/BaseEntity';
import { Column, Entity } from 'typeorm';

@Entity()
export class StaticContents extends BaseEntity {
  @Column('varchar', {
    nullable: false,
  })
  title: string;

  @Column('varchar', {
    nullable: false,
  })
  description: string;

  @Column('varchar', {
    nullable: false,
  })
  redirectionUrl: string;
}
