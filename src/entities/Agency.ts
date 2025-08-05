import { Admin } from '@app/entities/Admin';
import { BaseEntity } from '@app/entities/BaseEntity';
import { Country } from '@app/entities/Country';
import { Currency } from '@app/entities/Currency';
import { Subscription } from '@app/entities/Subscription';
import { SubscriptionConfig } from '@app/entities/SubscriptionConfig';
import { Column, Entity, ManyToOne, OneToMany, OneToOne } from 'typeorm';

@Entity()
export class Agency extends BaseEntity {
  @Column('varchar', { length: 255 })
  address: string;

  @Column('varchar', { length: 255 })
  phone: string;

  @Column('varchar', { length: 255 })
  email: string;

  @OneToOne(() => Country, (country) => country.agency)
  country: Country;

  @ManyToOne(() => Currency, (currency) => currency.agencies)
  currency: Currency;

  @OneToMany(() => Admin, (admin) => admin.agency)
  staff: Admin[];

  @OneToOne(() => SubscriptionConfig, (subscriptionConfig) => subscriptionConfig.agency)
  subscriptionConfig: SubscriptionConfig;

  @OneToMany(() => Subscription, (subscription) => subscription.agency)
  subscribedClients: Subscription[];
}
