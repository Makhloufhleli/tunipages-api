import { BaseEntity } from '@app/entities/BaseEntity';
import { Device } from '@app/entities/Device';
import { File } from '@app/entities/File';
import { Gender } from '@app/enums';
import { AutoMap } from '@automapper/classes';
import * as bcrypt from 'bcrypt';
import { Exclude } from 'class-transformer';
import { Factory } from 'nestjs-seeder';
import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  OneToMany,
  OneToOne,
  TableInheritance,
  Unique,
} from 'typeorm';

@Entity()
@TableInheritance({ column: { type: 'varchar', name: 'type' } })
export class User extends BaseEntity {
  @Column('varchar', {
    nullable: true,
    length: 128,
  })
  @Factory((faker, ctx) => ctx?.firstName ?? faker?.name?.firstName())
  @AutoMap()
  firstName: string;

  @Column('varchar', {
    nullable: true,
    length: 128,
  })
  @Factory((faker, ctx) => ctx?.firstName ?? faker?.name?.lastName())
  @AutoMap()
  lastName: string;

  @Column('enum', {
    enum: Gender,
    default: Gender.Male,
    nullable: false,
  })
  @Factory((faker, ctx) => ctx?.gender ?? faker?.helpers.objectValue(Gender))
  @AutoMap()
  gender: Gender;

  @Column({ unique: true })
  @Unique(['email'])
  @Factory((faker, ctx) => ctx?.email ?? faker?.internet?.email())
  @AutoMap()
  email: string;

  @Exclude({ toPlainOnly: true })
  @Column('varchar', {
    nullable: true,
    length: 128,
  })
  @Factory((faker, ctx) => ctx?.password ?? faker?.internet?.password())
  @AutoMap()
  password: string;

  @OneToOne(() => File, (file) => file.user)
  @Factory((faker, ctx) => ctx.avatar ?? faker.image.avatar())
  @AutoMap()
  avatar: File;

  @Column('varchar', {
    nullable: true,
  })
  @Factory((faker, ctx) => ctx.address ?? faker.address.streetAddress())
  @AutoMap()
  address: string;

  @OneToMany(() => Device, (device) => device.user)
  devices: Device[];

  @BeforeUpdate()
  @BeforeInsert()
  async hashPassword() {
    if (this.password) {
      this.password = await bcrypt.hash(this.password, 10);
    }
  }
}
