import { BaseEntity } from '@app/entities/BaseEntity';
import { Subscription } from '@app/entities/Subscription';
import { SubscriptionConfig } from '@app/entities/SubscriptionConfig';
import { SubscriptionUnits } from '@app/enums/SubscriptionUnits';
import { Column, Entity, ManyToOne } from 'typeorm';

@Entity()
export class SubscriptionDiscount extends BaseEntity {
  @Column('int', {
    nullable: false,
  })
  discountPercentage: number;

  @Column('enum', {
    enum: SubscriptionUnits,
    default: SubscriptionUnits.MONTH,
    nullable: false,
  })
  unit: SubscriptionUnits;

  @ManyToOne(() => SubscriptionConfig, (subscriptionConfig) => subscriptionConfig.discounts)
  subscriptionConfig: SubscriptionConfig;

  @ManyToOne(() => Subscription, (subscription) => subscription.discount)
  subscription: Subscription;
}
