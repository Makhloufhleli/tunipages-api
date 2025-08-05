import { AppModule } from '@app/app.module';
import { getDatabaseConfig } from '@app/constants/typeorm.config';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import type { DataSourceOptions } from 'typeorm';
import { DataSource } from 'typeorm';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);

  const configService = app.get(ConfigService);

  return new DataSource((await getDatabaseConfig(configService, true)) as DataSourceOptions);
}

export default bootstrap();
