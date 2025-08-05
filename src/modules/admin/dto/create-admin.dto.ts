import { CreateUserDto } from '@app/shared/dto/create-user.dto';
import { AutoMap } from '@automapper/classes';

export class CreateAdminDto extends CreateUserDto {
  @AutoMap()
  password: string;
}
