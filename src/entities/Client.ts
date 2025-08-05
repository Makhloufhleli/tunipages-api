import { ClientBusinessSectors } from '@app/entities/ClientBusinessSectors';
import { Subscription } from '@app/entities/Subscription';
import { User } from '@app/entities/User';
import { ChildEntity, Column, JoinColumn, OneToMany } from 'typeorm';

@ChildEntity()
export class Client extends User {
  @Column('varchar', {
    nullable: false,
    length: 255,
  })
  taxNumber: string;

  @Column('varchar', {
    nullable: false,
    length: 255,
  })
  companyName: string;

  @OneToMany(() => Subscription, (subscription) => subscription.client)
  subscriptions: Subscription[];

  @OneToMany(() => ClientBusinessSectors, (businessSector) => businessSector.client)
  @JoinColumn({ referencedColumnName: 'clientId' })
  businessSectors: ClientBusinessSectors[];
}
