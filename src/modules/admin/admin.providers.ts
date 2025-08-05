import { ADMIN_REPOSITORY } from '@app/modules/admin/admin-repository.interface';
import { ADMIN_SERVICE } from '@app/modules/admin/admin-service.interface';
import { AdminMapper } from '@app/modules/admin/admin.mapper';
import { AdminRepository } from '@app/modules/admin/admin.repository';
import { AdminService } from '@app/modules/admin/admin.service';
import { Provider } from '@nestjs/common';
export const AdminProviders: Provider[] = [
  { provide: ADMIN_REPOSITORY, useClass: AdminRepository },
  { provide: ADMIN_SERVICE, useClass: AdminService },
  AdminMapper,
];
