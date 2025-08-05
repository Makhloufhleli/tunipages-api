import { AutoMap } from '@automapper/classes';

export class CommonReadDto {
  @AutoMap()
  id: number;
  createdAt: Date;
  updatedAt: Date;
  deletedAt: Date;
}
