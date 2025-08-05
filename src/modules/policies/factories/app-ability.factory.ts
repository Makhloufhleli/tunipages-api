import type { Ability } from '@app/entities/Ability';
import { Client } from '@app/entities/Client';
import { AppActions } from '@app/enums/AppActions';
import { ClaimerType } from '@app/enums/ClaimerType';
import {
  ABILITY_SERVICE,
  IAbilityService,
} from '@app/modules/abilities/interfaces/IAbilities.service';
import type {
  AddCanRule,
  ICaslAbilityFactory,
} from '@app/modules/casl/interfaces/ICaslAbility.factory';
import type { AppAbilityParams } from '@app/modules/policies/types/app.ability';
import { subjectNames } from '@app/modules/policies/types/app.subjects';
import type { IJwtPayload } from '@app/shared/jwt/jwt.payload';
import { Inject, Injectable } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { Request } from 'express';

@Injectable()
export class AppAbilityFactory implements ICaslAbilityFactory<AppAbilityParams> {
  constructor(
    @Inject(REQUEST)
    private request: Request,
    @Inject(ABILITY_SERVICE)
    private readonly abilityService: IAbilityService,
  ) {}

  async defineAbility(can: AddCanRule<AppAbilityParams>): Promise<void> {
    const payload = (this.request as any).user as IJwtPayload;

    if (payload.claimerType === ClaimerType.Admin) {
      await this.defineAdminAbility(can, payload);
    } else {
      this.defineClientAbility(can, payload);
    }
  }

  protected async defineAdminAbility(
    can: AddCanRule<AppAbilityParams>,
    payload: IJwtPayload,
  ): Promise<void> {
    const abilities: Ability[] = await this.abilityService.getAbilitiesByProfile(payload.sub);

    for (const ability of abilities) {
      can(ability.action, subjectNames[ability.subjectName]);
    }
  }

  protected defineClientAbility(can: AddCanRule<AppAbilityParams>, payload: IJwtPayload): void {
    // Authenticated client's ID
    const clientId = payload.sub;

    // Clients
    can([AppActions.READ, AppActions.UPDATE, AppActions.ARCHIVE], Client, {
      id: clientId,
    });
  }
  // TODO: Add more abilities here
}
