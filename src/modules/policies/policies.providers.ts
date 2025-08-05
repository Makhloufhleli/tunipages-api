import { CASL_ABILITY_FACTORY } from '@app/modules/casl/interfaces/ICaslAbility.factory';
import { AppAbilityFactory } from '@app/modules/policies/factories/app-ability.factory';
import type { Provider } from '@nestjs/common';
import { Scope } from '@nestjs/common';

export const PoliciesProviders: Provider[] = [
  {
    provide: CASL_ABILITY_FACTORY,
    useClass: AppAbilityFactory,
    scope: Scope.REQUEST,
  },
];
// Provide all policies here
export const PolicyHandlersProviders: Provider[] = [
  // Users policies
];
