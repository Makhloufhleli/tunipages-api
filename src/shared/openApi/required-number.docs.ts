import { applyDecorators } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';
import { IsDefined, IsNotEmpty, IsNumber } from 'class-validator';

export const RequiredNUmber = (fieldName: string) =>
  applyDecorators(
    IsNotEmpty({ message: `${fieldName} is required` }),
    IsNumber({}, { message: `${fieldName} must be a string` }),
    IsDefined({ message: `${fieldName} is required` }),
    ApiProperty({
      name: fieldName,
      type: Number,
      required: true,
    }),
  );
