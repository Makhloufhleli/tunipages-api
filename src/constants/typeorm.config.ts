import '@app/common/dotenv';

import { environmentConstants } from '@app/constants/environment.constants';
import { SnakeNamingStrategy } from '@app/strategies/snake-naming.strategy';
import type { ConfigService } from '@nestjs/config';
import type { TypeOrmModuleOptions } from '@nestjs/typeorm';

const { environment } = environmentConstants;
export const getDatabaseConfig = async (
  configService: ConfigService,
  loadMigrations = false,
): Promise<TypeOrmModuleOptions> => ({
  type: 'mysql',
  host: configService.get(environment.DB_HOST),
  port: Number.parseInt(configService.get(environment.DB_PORT) || '', 10),
  username: configService.get(environment.DB_USER),
  password: configService.get(environment.DB_PASSWORD),
  database: configService.get(environment.DB_NAME),
  namingStrategy: new SnakeNamingStrategy(),
  autoLoadEntities: false,
  entities: ['dist/entities/**/*.js'],
  synchronize: false,
  migrations: loadMigrations ? ['dist/migrations/**/*.js'] : [],
});
