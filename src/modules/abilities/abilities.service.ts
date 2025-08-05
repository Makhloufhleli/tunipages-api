import { Ability } from '@app/entities/Ability';
import {
  ABILITY_REPOSITORY,
  IAbilityRepository,
} from '@app/modules/abilities/interfaces/IAbilities.repository';
import type { IAbilityService } from '@app/modules/abilities/interfaces/IAbilities.service';
import { Inject, Injectable, Logger } from '@nestjs/common';

@Injectable()
export class AbilityService implements IAbilityService {
  constructor(
    @Inject(ABILITY_REPOSITORY)
    private readonly abilityRepository: IAbilityRepository,
  ) {}

  async getAllAbilities(): Promise<Ability[]> {
    try {
      return await this.abilityRepository.getAllAbilities();
    } catch (error) {
      Logger.error(error);

      throw error;
    }
  }

  async getAbilityById(id: number): Promise<Ability | null> {
    return this.abilityRepository.getAbilityById(id);
  }

  async getAbilitiesByProfile(id: number): Promise<Ability[]> {
    try {
      return await this.abilityRepository.getAbilitiesByProfile(id);
    } catch (error) {
      Logger.error(error);
      throw error;
    }
  }
}
