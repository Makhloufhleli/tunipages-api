import { TryCatch } from '@app/decorators/try-catch.decorator';
import { Admin } from '@app/entities/Admin';
import { ADMIN_REPOSITORY, IAdminRepository } from '@app/modules/admin/admin-repository.interface';
import { IAdminService } from '@app/modules/admin/admin-service.interface';
import { CreateAdminDto } from '@app/modules/admin/dto/create-admin.dto';
import { ReadAdminDto } from '@app/modules/admin/dto/read-admin.dto';
import { AUTH_SERVICE, IAuthService } from '@app/modules/auth/auth.service.interface';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { MailerService } from '@nestjs-modules/mailer';
import { ConflictException, Inject, Injectable } from '@nestjs/common';

@Injectable()
export class AdminService implements IAdminService {
  @Inject(ADMIN_REPOSITORY)
  private readonly adminRepository: IAdminRepository;

  @Inject(AUTH_SERVICE)
  private readonly authService: IAuthService;

  @Inject()
  private readonly mailerService: MailerService;

  @InjectMapper()
  private readonly classMapper: Mapper;

  @TryCatch()
  async createAdmin(createAdminDto: CreateAdminDto): Promise<ReadAdminDto> {
    if (await this.adminRepository.isEmailExists(createAdminDto.email)) {
      throw new ConflictException(`Email ${createAdminDto.email} already taken!`);
    }

    createAdminDto.password = await this.authService.generatePassword();

    this.mailerService.sendMail({
      to: createAdminDto.email,
      subject: `Welcome admin on Our Platform! Your Credentials Enclosed`,
      template: process.cwd() + '/src/templates/email',
      context: {
        email: createAdminDto.email,
        password: createAdminDto.password,
        role: 'Admin',
      },
    });

    return await this.classMapper.mapAsync(
      await this.adminRepository.createAdmin(
        await this.classMapper.mapAsync(createAdminDto, CreateAdminDto, Admin),
      ),
      Admin,
      ReadAdminDto,
    );
  }

  @TryCatch()
  async paginateAdmins(params: PaginationParamsDto): Promise<PaginationResponseDto<ReadAdminDto>> {
    const data = await this.adminRepository.paginateAdmins(params);
    const mappedResults = await this.classMapper.mapArrayAsync(data.results, Admin, ReadAdminDto);
    return {
      ...data,
      results: mappedResults,
    };
  }
}
