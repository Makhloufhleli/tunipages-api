import { RequiredString } from '@app/shared/openApi/required-string.docs';
import { IsEmail } from 'class-validator';

export class CreateAgencyDTO {
  @RequiredString('address')
  address: string;

  @RequiredString('phone')
  phone: string;

  @RequiredString('email')
  @IsEmail({}, { message: 'email must be a valid email' })
  email: string;

  countryId: number;

  currencyId: number;

  staff: number[];
}
