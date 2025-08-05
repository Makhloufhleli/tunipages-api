import { ResponseNUmberProperty } from '@app/shared/openApi/response-number-property.docs';
import { ResponseStringProperty } from '@app/shared/openApi/response-string-property.docs';

export class ReadCurrencyDto {
  @ResponseNUmberProperty('id')
  id: number;
  @ResponseStringProperty('name')
  name: string;
  @ResponseStringProperty('code')
  code: string;
  @ResponseStringProperty('symbol')
  symbol: string;
}
