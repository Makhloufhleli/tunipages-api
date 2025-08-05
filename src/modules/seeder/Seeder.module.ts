import { environmentConstants } from '@app/constants/environment.constants';
import { AuthModule } from '@app/modules/auth/auth.module';
import { DatabaseModule } from '@app/modules/database/database.module';
import { ReceiverModule } from '@app/modules/receiver/receiver.module';
import { SeederManager } from '@app/modules/seeder/seeder.manager';
import { SeederServiceProviders } from '@app/modules/seeder/seeder.providers';
import { UserModule } from '@app/modules/user/user.module';
import { MailerModule } from '@nestjs-modules/mailer';
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
const { Services } = SeederServiceProviders;
const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD, DEFAULT_FROM_EMAIL } =
  environmentConstants.environment;

@Module({
  imports: [
    DatabaseModule,
    UserModule,
    ReceiverModule,
    AuthModule,
    MailerModule.forRootAsync({
      useFactory: (configService: ConfigService) => ({
        transport: {
          host: configService.get<string>(SMTP_HOST),
          port: Number(configService.get<string>(SMTP_PORT)),
          secure: false, // upgrade later with STARTTLS
          auth: {
            user: configService.get<string>(SMTP_USER),
            pass: configService.get<string>(SMTP_PASSWORD),
          },
        },
        defaults: {
          from: configService.get<string>(DEFAULT_FROM_EMAIL),
        },
        template: {
          dir: process.cwd() + '/templates/',
          adapter: new HandlebarsAdapter(), // or new PugAdapter() or new EjsAdapter()
          options: {
            strict: true,
          },
        },
      }),
      imports: [ConfigModule],
      inject: [ConfigService],
    }),
  ],
  controllers: [],
  providers: [...Services, SeederManager],
  exports: [],
})
export class SeederModule {}
