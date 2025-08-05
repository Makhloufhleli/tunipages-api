import { BaseEntity } from '@app/entities/BaseEntity';
import { User } from '@app/entities/User';
import { Column, Entity, ManyToOne } from 'typeorm';

@Entity()
export class Device extends BaseEntity {
  @Column()
  userAgent: string;

  @Column()
  ipAddress: string;

  @Column({ type: 'text', nullable: true })
  refreshToken: string;

  @Column({ default: false })
  isExpired: boolean;

  @ManyToOne(() => User, (user) => user.devices)
  user: User;
}
