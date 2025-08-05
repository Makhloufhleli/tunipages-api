import type { CaslAbility } from '@app/modules/casl/types/casl.ability';
import type { AbilityBuilder, AbilityTuple } from '@casl/ability';

export const CASL_ABILITY_FACTORY = Symbol('CASL_ABILITY_FACTORY');

export type AddCanRule<T extends AbilityTuple> = AbilityBuilder<CaslAbility<T>>['can'];

export type AddCannotRule<T extends AbilityTuple> = AbilityBuilder<CaslAbility<T>>['cannot'];

/**
 * The `ICaslAbilityFactory` interface is defining a contract for a class or object
 * that can create and define CaslAbility instances.
 * It has a generic type parameter `T` which represents the tuple of abilities
 * that the CaslAbility instance will have.
 */
export interface ICaslAbilityFactory<T extends AbilityTuple> {
  /**
   * Defining rules goes here using can() and cannot().
   * For documentation about these functions, see @casl/ability official documentation:
   * https://casl.js.org/en/guide/intro
   *
   * @param {AddCanRule<T>} can
   * @param {AddCannotRule<T>} cannot
   */
  defineAbility(can: AddCanRule<T>, cannot: AddCannotRule<T>): Promise<void>;
}
