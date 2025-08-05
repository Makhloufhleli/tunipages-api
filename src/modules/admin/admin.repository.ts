import { TryCatch } from '@app/decorators/try-catch.decorator';
import { Admin } from '@app/entities/Admin';
import { IAdminRepository } from '@app/modules/admin/admin-repository.interface';
import { BaseRepository } from '@app/shared/base.repository';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';
import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class AdminRepository extends BaseRepository<Admin> implements IAdminRepository {
  constructor(private readonly dataSource: DataSource) {
    super(Admin, dataSource);
  }

  @TryCatch()
  async createAdmin(admin: Admin): Promise<Admin> {
    return await this.save(admin);
  }

  @TryCatch()
  async paginateAdmins(params: PaginationParamsDto): Promise<PaginationResponseDto<Admin>> {
    const queryBuilder = await this.createQueryBuilder('admin').where('admin.isSuper = :isSuper', {
      isSuper: false,
    });
    return await this.paginate(queryBuilder, params, 'admin');
  }

  @TryCatch()
  async isEmailExists(email: string): Promise<boolean> {
    const result = await this.createQueryBuilder('admin')
      .select(`admin.email`)
      .where(`admin.email = :email`, { email })
      .getOne();
    return !!result;
  }
}
