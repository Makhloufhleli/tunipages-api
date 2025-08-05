import type { Ability } from '@app/entities/Ability';
import type { DeepPartial, DeleteResult, InsertResult } from 'typeorm';

export const ABILITY_REPOSITORY = Symbol('ABILITY_REPOSITORY');

export interface IAbilityRepository {
  /**
   *
   * @param abilities Array<DeepPartial<Ability>>
   * @returns Promise<InsertResult>
   */
  seedAbilities(abilities: Array<DeepPartial<Ability>>): Promise<InsertResult>;

  /**
   * @brief clears the Ability table
   *
   * @returns Promise<DeleteResult>
   */
  clearAbilities(): Promise<DeleteResult>;

  /**
   * @brief gets the abilities permitted for a given userAccess
   *
   */
  getAbilitiesByProfile(id: number): Promise<Ability[]>;

  /**
   * @brief gets all Abilities
   *
   * @param profile Permissions
   * @returns Promise<Ability[]>
   */
  getAllAbilities(): Promise<Ability[]>;

  /**
   * @brief gets an ability by its id, returns null if it doesn't exist
   *
   * @param id number
   * @returns Promise<Ability | null>
   */
  getAbilityById(id: number): Promise<Ability | null>;
}
