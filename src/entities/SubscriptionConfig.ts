import { Agency } from '@app/entities/Agency';
import { BaseEntity } from '@app/entities/BaseEntity';
import { SubscriptionDiscount } from '@app/entities/SubscriptionDiscount';
import { Column, Entity, OneToMany, OneToOne } from 'typeorm';

@Entity()
export class SubscriptionConfig extends BaseEntity {
  @Column('int', {
    nullable: false,
  })
  pricePerMonth: number;

  @OneToOne(() => Agency, (agency) => agency.subscriptionConfig)
  agency: Agency;

  @OneToMany(
    () => SubscriptionDiscount,
    (subscriptionDiscount) => subscriptionDiscount.subscriptionConfig,
  )
  discounts: SubscriptionDiscount[];
}
