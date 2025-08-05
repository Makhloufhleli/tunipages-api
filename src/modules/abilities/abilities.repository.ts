import { Ability } from '@app/entities/Ability';
import type { IAbilityRepository } from '@app/modules/abilities/interfaces/IAbilities.repository';
import { BaseRepository } from '@app/shared/base.repository';
import { Injectable } from '@nestjs/common';
import type { DeepPartial, DeleteResult, InsertResult } from 'typeorm';
import { DataSource } from 'typeorm';

@Injectable()
export class AbilityRepository extends BaseRepository<Ability> implements IAbilityRepository {
  constructor(private readonly dataSource: DataSource) {
    super(Ability, dataSource);
  }

  async getAbilityById(id: number): Promise<Ability | null> {
    return await this.createQueryBuilder().where({ id }).getOne();
  }

  async getAllAbilities(): Promise<Ability[]> {
    return await this.createQueryBuilder().getMany();
  }

  async getAbilitiesByProfile(id: number): Promise<Ability[]> {
    return this.createQueryBuilder('abilities')
      .leftJoin('abilities.profiles', 'profile')
      .where('profile.id = :id', { id })
      .getMany();
  }

  async seedAbilities(abilities: Array<DeepPartial<Ability>>): Promise<InsertResult> {
    return await this.createQueryBuilder().insert().into(Ability).values(abilities).execute();
  }

  async clearAbilities(): Promise<DeleteResult> {
    return await this.delete({});
  }
}
