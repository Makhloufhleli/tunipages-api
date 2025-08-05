import { AbilityRepository } from '@app/modules/abilities/abilities.repository';
import { AbilityService } from '@app/modules/abilities/abilities.service';
import { ABILITY_REPOSITORY } from '@app/modules/abilities/interfaces/IAbilities.repository';
import { ABILITY_SERVICE } from '@app/modules/abilities/interfaces/IAbilities.service';
import type { Provider } from '@nestjs/common';

export const AbilityServiceProviders: Provider[] = [
  { provide: ABILITY_SERVICE, useClass: AbilityService },
];

export const AbilityRepositoryProviders: Provider[] = [
  { provide: ABILITY_REPOSITORY, useClass: AbilityRepository },
];
