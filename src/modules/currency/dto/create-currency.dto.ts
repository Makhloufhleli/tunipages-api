import { RequiredString } from '@app/shared/openApi/required-string.docs';
import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCurrencyDto {
  @RequiredString('name')
  @ApiProperty({
    type: String,
    example: 'Tunisian Dinar',
  })
  @AutoMap()
  name: string;

  @RequiredString('code')
  @ApiProperty({
    type: String,
    example: 'TND',
  })
  @AutoMap()
  code: string;

  @RequiredString('symbol')
  @ApiProperty({
    type: String,
    example: 'DT',
  })
  @AutoMap()
  symbol: string;
}
