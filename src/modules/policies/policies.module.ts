import { AbilitiesModule } from '@app/modules/abilities/abilities.module';
import { CASL_ABILITY_FACTORY } from '@app/modules/casl/interfaces/ICaslAbility.factory';
import {
  PoliciesProviders,
  PolicyHandlersProviders,
} from '@app/modules/policies/policies.providers';
import { Global, Module } from '@nestjs/common';

@Global()
@Module({
  providers: [...PoliciesProviders, ...PolicyHandlersProviders],
  exports: [CASL_ABILITY_FACTORY],
  imports: [AbilitiesModule],
})
export class PoliciesModule {}
