import { Tender } from '@app/entities/Tender';
import { User } from '@app/entities/User';
import { ChildEntity, OneToMany } from 'typeorm';

@ChildEntity()
export class Promoter extends User {
  @OneToMany(() => Tender, (Tender) => Tender.promoter)
  promotedOffers: Tender[];
}
