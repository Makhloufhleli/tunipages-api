import { BaseEntity } from '@app/entities/BaseEntity';
import { User } from '@app/entities/User';
import { Column, Entity, JoinColumn, OneToOne } from 'typeorm';

@Entity()
export class File extends BaseEntity {
  @Column('varchar', {
    nullable: true,
  })
  path: string;

  @OneToOne(() => User, (user) => user.avatar)
  @JoinColumn({ name: 'user_id' })
  user: User;
}
