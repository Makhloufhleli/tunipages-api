import { applyDecorators } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';

export const ResponseNUmberProperty = (fieldName: string) =>
  applyDecorators(
    ApiProperty({
      name: fieldName,
      type: Number,
    }),
  );
