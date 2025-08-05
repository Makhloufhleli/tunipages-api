import { ApiProperty } from '@nestjs/swagger';
import { Factory } from 'nestjs-seeder';
import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { BaseEntity } from 'typeorm/repository/BaseEntity';

@Entity()
export class TermsOfUse extends BaseEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('varchar', {
    nullable: false,
  })
  @Factory((faker, ctx) => ctx?.content ?? faker?.lorem?.paragraph())
  @ApiProperty()
  content: string;
}
