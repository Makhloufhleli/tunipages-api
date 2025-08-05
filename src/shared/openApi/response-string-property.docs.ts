import { applyDecorators } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';

export const ResponseStringProperty = (fieldName: string) =>
  applyDecorators(
    ApiProperty({
      name: fieldName,
      type: String,
      required: true,
    }),
  );
