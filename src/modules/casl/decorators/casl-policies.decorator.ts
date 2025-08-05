import type { CaslPolicyHandler } from '@app/modules/casl/types/casl-policy.handler';
import type { AbilityTuple } from '@casl/ability';
import { SetMetadata } from '@nestjs/common';

export const CASL_POLICIES_KEY = 'casl_policies';

export const CaslPolicies = <T extends AbilityTuple>(...handlers: Array<CaslPolicyHandler<T>>) =>
  SetMetadata(CASL_POLICIES_KEY, handlers);
