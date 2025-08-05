import { GetAllAbilitiesSwagger } from '@app/modules/abilities/controllers/abilities.swagger';
import {
  ABILITY_SERVICE,
  IAbilityService,
} from '@app/modules/abilities/interfaces/IAbilities.service';
import { Controller, Get, Inject } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Abilities')
@Controller('abilities')
export class AbilitiesController {
  @Inject(ABILITY_SERVICE)
  private readonly abilityService: IAbilityService;

  @Get()
  @GetAllAbilitiesSwagger()
  getAbilities() {
    return this.abilityService.getAllAbilities();
  }
}
