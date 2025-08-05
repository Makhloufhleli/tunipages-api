import { applyDecorators } from '@nestjs/common';
import { IsDefined, IsNotEmpty, IsString } from 'class-validator';

export const RequiredString = (fieldName: string) =>
  applyDecorators(
    IsNotEmpty({ message: `${fieldName} is required` }),
    IsString({ message: `${fieldName} must be a string` }),
    IsDefined({ message: `${fieldName} is required` }),
  );
