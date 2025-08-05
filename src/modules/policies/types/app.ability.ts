import { AppActions } from '@app/enums/AppActions';
import type { CaslAbility } from '@app/modules/casl/types/casl.ability';
import type { AppSubjects } from '@app/modules/policies/types/app.subjects';

export type AppAbilityParams = [AppActions, AppSubjects];

export type AppAbility = CaslAbility<AppAbilityParams>;
