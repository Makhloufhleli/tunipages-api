import { Admin } from '@app/entities/Admin';
import { AUTH_SERVICE, IAuthService } from '@app/modules/auth/auth.service.interface';
import { ISeederService } from '@app/modules/seeder/seeder.services.interfaces';
import { IUserService, USER_SERVICE } from '@app/modules/user/user.service.interface';
import { MailerService } from '@nestjs-modules/mailer';
import { Inject, Injectable, Logger } from '@nestjs/common';

@Injectable()
export class SeederService implements ISeederService {
  private readonly logger = new Logger(SeederService.name);
  constructor(
    @Inject(USER_SERVICE)
    private userService: IUserService,
    @Inject(AUTH_SERVICE)
    private readonly authService: IAuthService,
    private readonly mailerService: MailerService,
  ) {}

  async seedSuperAdmin(admin: Admin) {
    try {
      const superAdmin = new Admin();
      superAdmin.email = admin.email;
      superAdmin.password = admin.password;
      superAdmin.firstName = admin.firstName;
      superAdmin.lastName = admin.lastName;
      superAdmin.isSUper = true;
      superAdmin.password = await this.authService.generatePassword();

      this.mailerService
        .sendMail({
          to: superAdmin.email,
          subject: `Welcome as super admin on Our Platform! Your Credentials Enclosed`,
          template: process.cwd() + '/src/templates/email',
          context: {
            email: superAdmin.email,
            password: superAdmin.password,
            role: 'Super Admin',
          },
        })
        .then(() => {
          this.logger.log(`Email sent to ${superAdmin.email}`);
        })
        .catch((error) => {
          this.logger.error(error);
          throw error;
        });

      return await this.userService.createAdmin(superAdmin);
    } catch (error) {
      Logger.error(error, SeederService.name);
      throw error;
    }
  }
}
