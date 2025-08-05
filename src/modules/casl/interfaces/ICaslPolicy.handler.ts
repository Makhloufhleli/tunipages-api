import type { CaslAbility } from '@app/modules/casl/types/casl.ability';
import type { AbilityTuple, InferSubjects } from '@casl/ability';

export interface ICaslPolicyHandler<
  T extends AbilityTuple,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  S extends InferSubjects<any> = InferSubjects<any>,
> {
  handle(ability: CaslAbility<T>, subject?: S): Promise<boolean>;

  resolveSubject?(): Promise<S | undefined>;
}
