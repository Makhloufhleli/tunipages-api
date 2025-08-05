import type { AbilityTuple, MongoAbility } from '@casl/ability';

export type CaslAbility<T extends AbilityTuple> = MongoAbility<T>;
