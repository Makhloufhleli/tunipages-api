import type { ICaslPolicyHandler } from '@app/modules/casl/interfaces/ICaslPolicy.handler';
import type { CaslAbility } from '@app/modules/casl/types/casl.ability';
import type { AbilityTuple } from '@casl/ability';
import type { Type } from '@nestjs/common';

export type CaslPolicyHandlerCallback<T extends AbilityTuple> = (
  ability: CaslAbility<T>,
) => Promise<boolean>;

export type CaslPolicyHandler<T extends AbilityTuple> =
  | ICaslPolicyHandler<T>
  | Type<ICaslPolicyHandler<T>>
  | CaslPolicyHandlerCallback<T>;
