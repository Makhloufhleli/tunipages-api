import { Public } from '@app/decorators/public.decorator';
import { CreateCurrencyDto } from '@app/modules/currency/dto/create-currency.dto';
import { ReadCurrencyDto } from '@app/modules/currency/dto/read-currency.dto';
import { Post, applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiCreatedResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

export const CreateCurrencyDocs = () =>
  applyDecorators(
    Public(),
    Post(),
    ApiOperation({
      summary: 'creates a currency using the provided data and returns the result',
    }),
    ApiBody({
      description: 'The data required to create a new currency',
      type: CreateCurrencyDto,
      required: true,
      examples: {
        euro: {
          value: {
            name: 'Euro',
            code: 'EUR',
            symbol: '€',
          },
        },
        tunisianDinar: {
          value: {
            name: 'Tunisian Dinar',
            code: 'TND',
            symbol: 'د.ت',
          },
        },
      },
    }),
    ApiCreatedResponse({
      type: ReadCurrencyDto,
      description: 'The created currency',
      headers: {
        'Content-Type': {
          description: 'application/json',
          schema: {
            type: 'string',
            example: 'application/json',
          },
        },
      },
    }),
    ApiBadRequestResponse({
      description: 'Unauthorized',
      content: {
        'application/json': {
          schema: {
            type: 'object',
            properties: {
              statusCode: {
                type: 'number',
                example: 400,
              },
              message: {
                type: 'string',
                example: 'Bad Request',
              },
            },
          },
        },
      },
    }),
    ApiUnauthorizedResponse({
      description: 'Unauthorized',
      content: {
        'application/json': {
          schema: {
            type: 'object',
            properties: {
              statusCode: {
                type: 'number',
                example: 401,
              },
              message: {
                type: 'string',
                example: 'Unauthorized',
              },
            },
          },
        },
      },
    }),
  );
