import { ReadUserDto } from '@app/modules/user/dto/read-user.dto';
import { AutoMap } from '@automapper/classes';

export class ReadAdminDto extends ReadUserDto {
  @AutoMap()
  name: string;
}
