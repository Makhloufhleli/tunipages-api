import { Activity } from '@app/entities/Activity';
import { Avis } from '@app/entities/Avis';
import { BaseEntity } from '@app/entities/BaseEntity';
import { Promoter } from '@app/entities/Promoter';
import { Region } from '@app/entities/Region';
import { TenderStatus } from '@app/enums/TenderStatus';
import { TenderTypes } from '@app/enums/TenderTypes';
import { Column, Entity, ManyToOne } from 'typeorm';

@Entity()
export class Tender extends BaseEntity {
  @Column('enum', {
    enum: TenderStatus,
    nullable: false,
    default: TenderStatus.NEW,
  })
  status: TenderStatus;

  @Column('varchar', {
    nullable: false,
  })
  title: string;

  @Column('varchar', {
    nullable: false,
  })
  description: string;

  @ManyToOne(() => Activity, (activity) => activity.Tenders)
  activity: Activity;

  @Column('int', {
    nullable: false,
  })
  price: number;

  @Column('date', {
    nullable: false,
  })
  expirationDate: Date;

  @ManyToOne(() => Avis, (avis) => avis.Tenders)
  avis: Avis;

  @Column('enum', {
    enum: TenderTypes,
    nullable: false,
    default: TenderTypes.PUBLIC,
  })
  type: TenderTypes;

  @Column('date', {
    nullable: false,
  })
  startBiddingDate: Date;

  @Column('varchar', {
    nullable: false,
  })
  source: string;

  @Column('varchar', {
    nullable: false,
  })
  reference: string;

  @Column('varchar', {
    nullable: false,
  })
  specificationsReceivingAddress: string;

  @Column('varchar', {
    nullable: false,
  })
  specificationsPrice: number;

  @ManyToOne(() => Region, (region) => region.publishedOffers)
  region: Region;

  @ManyToOne(() => Promoter, (promoter) => promoter.promotedOffers)
  promoter: Promoter;
}
