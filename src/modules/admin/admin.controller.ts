import { ADMIN_SERVICE, IAdminService } from '@app/modules/admin/admin-service.interface';
import { CreateAdminDto } from '@app/modules/admin/dto/create-admin.dto';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { Body, Controller, Get, Inject, Post, Query } from '@nestjs/common';
import { ApiSecurity, ApiTags } from '@nestjs/swagger';

@Controller('admin')
@ApiSecurity('JWT-auth')
@ApiTags('Admin')
export class AdminController {
  @Inject(ADMIN_SERVICE)
  private readonly adminService: IAdminService;

  @Post()
  async createAdmin(@Body() createAdminDto: CreateAdminDto) {
    return this.adminService.createAdmin(createAdminDto);
  }

  @Get()
  async paginateAdmins(@Query() params: PaginationParamsDto) {
    return await this.adminService.paginateAdmins(params);
  }
}
