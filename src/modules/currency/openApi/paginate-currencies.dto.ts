import { Public } from '@app/decorators/public.decorator';
import { ReadCurrencyDto } from '@app/modules/currency/dto/read-currency.dto';
import { Get, applyDecorators } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';

export const PaginateCurrencyDocs = () =>
  applyDecorators(
    // TODO: Remove the `Public` decorator once the authentication is implemented and tested.
    Public(),
    Get(),
    ApiOperation({
      summary: 'paginate currencies using the provided parameters',
    }),
    ApiOkResponse({
      type: [ReadCurrencyDto],
      description: 'The paginated currencies',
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
