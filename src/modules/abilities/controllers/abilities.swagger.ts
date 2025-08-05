import { Ability } from '@app/entities/Ability';
import { applyDecorators } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiSecurity } from '@nestjs/swagger';

export const GetAllAbilitiesSwagger = () =>
  applyDecorators(
    ApiOperation({ summary: 'list abilities' }),
    ApiSecurity('JWT-auth'),
    ApiResponse({ type: [Ability] }),
  );
