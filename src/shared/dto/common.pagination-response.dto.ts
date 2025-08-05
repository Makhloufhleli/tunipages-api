import { AutoMap } from '@automapper/classes';
import { ApiProperty } from '@nestjs/swagger';
export class PaginationResponseDto<T> {
  @AutoMap()
  @ApiProperty({ type: [Object] })
  results: Array<T>;

  @AutoMap()
  @ApiProperty({ type: Number })
  total: number;

  @AutoMap()
  @ApiProperty({ type: Number })
  totalPerPage: number;

  @AutoMap()
  @ApiProperty({ type: Number, nullable: true })
  nextPage: number | null;

  @AutoMap()
  @ApiProperty({ type: Number, nullable: true })
  previousPage: number | null;

  @AutoMap()
  @ApiProperty({ type: Number, nullable: true })
  lastPage: number | null;
}
