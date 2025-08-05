import { Agency } from '@app/entities/Agency';
import { BaseEntity } from '@app/entities/BaseEntity';
import { Client } from '@app/entities/Client';
import { SubscriptionDiscount } from '@app/entities/SubscriptionDiscount';
import { SubscriptionUnits } from '@app/enums/SubscriptionUnits';
import { Column, Entity, ManyToOne, OneToMany, OneToOne } from 'typeorm';

@Entity()
export class Subscription extends BaseEntity {
  @Column('enum', {
    enum: SubscriptionUnits,
    default: SubscriptionUnits.MONTH,
    nullable: false,
  })
  unit: SubscriptionUnits;

  @Column('int', {
    nullable: false,
  })
  duration: number;

  @OneToMany(() => Agency, (agency) => agency.subscribedClients)
  agency: Agency;

  @ManyToOne(() => Client, (client) => client.subscriptions)
  client: Client;

  @OneToOne(() => SubscriptionDiscount, (subscriptionDiscount) => subscriptionDiscount.subscription)
  discount: SubscriptionDiscount;

  @Column('timestamp', {
    nullable: true,
  })
  lastNotificationSentAt: Date;
}
