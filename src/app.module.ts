import { AppProviders } from '@app/app.providers';
import { environmentConstants } from '@app/constants/environment.constants';
import { AbilitiesModule } from '@app/modules/abilities/abilities.module';
import { AdminModule } from '@app/modules/admin/admin.module';
import { AuthModule } from '@app/modules/auth/auth.module';
import { BusinessSectorModule } from '@app/modules/business-sector/business-sector.module';
import { CaslModule } from '@app/modules/casl/casl.module';
import { CountryModule } from '@app/modules/country/country.module';
import { CurrencyModule } from '@app/modules/currency/currency.module';
import { DatabaseModule } from '@app/modules/database/database.module';
import { DeviceModule } from '@app/modules/device/device.module';
import { FileManagerOptionsStrategy } from '@app/modules/file-manager/enum/file-options-strategy';
import { FileManagerModule } from '@app/modules/file-manager/file-manager.module';
import { JwtModule as AppJwtModule } from '@app/modules/jwt/jwt.module';
import { PoliciesModule } from '@app/modules/policies/policies.module';
import { UserModule } from '@app/modules/user/user.module';
import { classes } from '@automapper/classes';
import { CamelCaseNamingConvention } from '@automapper/core';
import { AutomapperModule } from '@automapper/nestjs';
import { MailerModule } from '@nestjs-modules/mailer';
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { AcceptLanguageResolver, HeaderResolver, I18nModule } from 'nestjs-i18n';
import * as path from 'path';

const {
  ACCESS_TOKEN_SECRET,
  ACCESS_TOKEN_TIME_TO_LIVE,
  SMTP_HOST,
  SMTP_PORT,
  SMTP_USER,
  SMTP_PASSWORD,
  DEFAULT_FROM_EMAIL,
} = environmentConstants.environment;

@Module({
  imports: [
    PassportModule.register({ defaultStrategy: 'jwt', session: true }),
    JwtModule.registerAsync({
      useFactory: async (configService: ConfigService) => ({
        secret: configService.get<string>(ACCESS_TOKEN_SECRET),
        signOptions: { expiresIn: configService.get<string>(ACCESS_TOKEN_TIME_TO_LIVE) },
      }),
      imports: [ConfigModule],
      inject: [ConfigService],
    }),
    I18nModule.forRoot({
      fallbackLanguage: 'en',
      fallbacks: {
        'en-*': 'en',
        'fr-*': 'fr',
      },
      loaderOptions: {
        path: path.join(__dirname, '/i18n/'),
        watch: true,
      },
      resolvers: [{ use: HeaderResolver, options: ['x-lang'] }, AcceptLanguageResolver],
      typesOutputPath: path.join(__dirname, '../src/generated/i18n.generated.ts'),
    }),
    AutomapperModule.forRoot({
      strategyInitializer: classes(),
      namingConventions: {
        source: new CamelCaseNamingConvention(),
        destination: new CamelCaseNamingConvention(),
      },
    }),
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
    DatabaseModule,
    UserModule,
    AuthModule,
    DeviceModule,
    AppJwtModule,
    CaslModule,
    AbilitiesModule,
    PoliciesModule,
    CurrencyModule,
    CountryModule,
    BusinessSectorModule,
    AdminModule,
    FileManagerModule.forRootAsync({
      useFactory: async (configService: ConfigService) => ({
        strategy: configService.get<string>('FILE_MANAGER_STRATEGY') as FileManagerOptionsStrategy,
        localFolderPath: configService.get<string>('FILE_MANAGER_LOCAL_FOLDER_PATH'),
      }),
      imports: [ConfigModule],
      inject: [ConfigService],
    }),
  ],
  controllers: [],
  providers: [...AppProviders],
})
export class AppModule {}
