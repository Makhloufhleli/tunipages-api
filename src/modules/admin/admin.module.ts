import { AdminController } from '@app/modules/admin/admin.controller';
import { AdminProviders } from '@app/modules/admin/admin.providers';
import { AuthModule } from '@app/modules/auth/auth.module';
import { Module } from '@nestjs/common';

@Module({
  controllers: [AdminController],
  providers: [...AdminProviders],
  imports: [AuthModule],
  exports: [...AdminProviders],
})
export class AdminModule {}
