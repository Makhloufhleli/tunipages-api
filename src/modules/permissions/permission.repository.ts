import { ThrowNotFound } from '@app/decorators/throw-not-found.decorator';
import { TryCatch } from '@app/decorators/try-catch.decorator';
import { Permission } from '@app/entities/Permission';
import { ReadPermissionDto } from '@app/modules/permissions/dto/read-permission.dto';
import { IPermissionRepository } from '@app/modules/permissions/interfaces/permission-repository.interface';
import { BaseRepository } from '@app/shared/base.repository';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';
import { Injectable } from '@nestjs/common';
import { DataSource, DeepPartial } from 'typeorm';

@Injectable()
export class PermissionRepository
  extends BaseRepository<Permission>
  implements IPermissionRepository
{
  constructor(private datasource: DataSource) {
    super(Permission, datasource);
  }

  /**
   * The function `getUserPermissions` retrieves the read permissions for a user, including the
   * associated abilities and user information.
   * @param {number} userId - The `userId` parameter is the unique identifier of the user for whom we
   * want to retrieve the permissions.
   * @returns a Promise that resolves to an array of ReadPermissionDto objects.
   */
  @TryCatch()
  async getUserPermissions(userId: number): Promise<ReadPermissionDto[]> {
    return await this.createQueryBuilder('permission')
      .leftJoinAndSelect('permission.abilities', 'permissionAbilities')
      .leftJoinAndSelect('permissionAbilities.ability', 'ability')
      .leftJoin('permission.users', 'userPermission')
      .leftJoin('userPermission.user', 'user')
      .where('user.id = :userId', { userId })
      .getMany();
  }

  /**
   * The `paginatePermissions` function takes in pagination parameters and returns a paginated list of
   * permissions.
   * @param {PaginationParamsDto} params - The `params` parameter is of type `PaginationParamsDto`. It is
   * an object that contains the pagination parameters for the query.
   * @returns a Promise that resolves to a PaginationResponseDto<ReadPermissionDto>.
   */
  @TryCatch()
  async paginatePermissions(
    params: PaginationParamsDto,
  ): Promise<PaginationResponseDto<ReadPermissionDto>> {
    const queryBuilder = this.createQueryBuilder('permission');
    return await this.paginate(queryBuilder, params, 'permission');
  }

  /**
   * The function creates a permission using the provided data and returns the created permission.
   * @param createPermissionDto - An object that represents the data needed to create a permission. It is
   * of type DeepPartial<Permission>, which means it is a partial representation of the Permission
   * entity.
   * @returns a Promise that resolves to a ReadPermissionDto.
   */
  @TryCatch()
  async createPermission(createPermissionDto: DeepPartial<Permission>): Promise<ReadPermissionDto> {
    return await this.save(createPermissionDto);
  }

  /**
   * The deletePermission function deletes a permission with the specified id and returns a boolean
   * indicating whether the deletion was successful.
   * @param {number} id - The `id` parameter is a number that represents the unique identifier of the
   * permission that needs to be deleted.
   * @returns a Promise that resolves to a boolean value.
   */
  @TryCatch()
  @ThrowNotFound()
  async deletePermission(id: number): Promise<boolean> {
    return (await this.delete(id)).affected > 0;
  }
}
