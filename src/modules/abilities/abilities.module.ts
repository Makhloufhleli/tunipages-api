import {
  AbilityRepositoryProviders,
  AbilityServiceProviders,
} from '@app/modules/abilities/abilities.provider';
import { Module } from '@nestjs/common';

@Module({
  controllers: [],
  providers: [...AbilityServiceProviders, ...AbilityRepositoryProviders],
  exports: [...AbilityServiceProviders],
})
export class AbilitiesModule {}
