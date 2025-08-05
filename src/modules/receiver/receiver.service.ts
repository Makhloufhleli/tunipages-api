import { Admin } from '@app/entities/Admin';
import type { IReceiverService } from '@app/modules/receiver/receiver.service.interface';
import { Injectable, Logger } from '@nestjs/common';
import { createPromptModule } from 'inquirer';

@Injectable()
export class ReceiverService implements IReceiverService {
  private readonly prompt = createPromptModule();

  private admin: Admin;

  constructor(private readonly logger: Logger) {}

  async receiveSuperAdminData(): Promise<Admin> {
    this.logger.log('Enter Super-admin Data');
    await this.prompt([
      {
        type: 'input',
        name: 'firstName',
        message: 'Enter First name',
      },
      {
        type: 'input',
        name: 'lastName',
        message: 'Enter Last name',
      },
      {
        type: 'input',
        name: 'email',
        message: 'Enter Email',
      },
    ]).then((answers) => {
      this.admin = new Admin();
      this.admin.email = answers.email;
      this.admin.password = answers.password;
      this.admin.firstName = answers.firstName;
      this.admin.lastName = answers.lastName;
    });

    return this.admin;
  }
}
