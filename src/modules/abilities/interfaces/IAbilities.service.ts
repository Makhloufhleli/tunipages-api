import type { Ability } from '@app/entities/Ability';
export const ABILITY_SERVICE = Symbol('ABILITY_SERVICE');

export interface IAbilityService {
  /**
   *
   * @param id number
   * @returns Promise<Ability | null>
   */
  getAbilitiesByProfile(id: number): Promise<Ability[]>;
  /**
   *
   * @param id ability id
   * @returns Promise<Ability | null>
   */
  getAbilityById(id: number): Promise<Ability | null>;
  /**
   *
   * @returns Promise<Ability[]>
   */
  getAllAbilities(): Promise<Ability[]>;
}
