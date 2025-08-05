import { TryCatch } from '@app/decorators/try-catch.decorator';
import { Permission } from '@app/entities/Permission';
import { ReadPermissionDto } from '@app/modules/permissions/dto/read-permission.dto';
import { IPermissionRepository } from '@app/modules/permissions/interfaces/permission-repository.interface';
import { IPermissionService } from '@app/modules/permissions/interfaces/permission-service.interface';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';
import { Inject, Injectable } from '@nestjs/common';
import { DeepPartial } from 'typeorm';

@Injectable()
export class PermissionService implements IPermissionService {
  constructor(
    @Inject()
    private readonly permissionRepository: IPermissionRepository,
  ) {}

  /**
   * The function `getUserPermissions` retrieves the read permissions for a user.
   * @param {number} userId - The `userId` parameter is a number that represents the unique identifier
   * of a user.
   * @returns a Promise that resolves to an array of ReadPermissionDto objects.
   */
  @TryCatch()
  async getUserPermissions(userId: number): Promise<ReadPermissionDto[]> {
    return await this.permissionRepository.getUserPermissions(userId);
  }

  /**
   * The function `paginatePermissions` takes in a `PaginationParamsDto` object and returns a `Promise`
   * that resolves to a `PaginationResponseDto` containing a list of `ReadPermissionDto` objects.
   * @param {PaginationParamsDto} params - The `params` parameter is of type `PaginationParamsDto`,
   * which is an object containing the pagination parameters for the query. It likely includes
   * properties such as `page`, `perPage`, `sortBy`, and `sortDirection`. These parameters are used to
   * determine which page of results to retrieve and how many
   * @returns a Promise that resolves to a PaginationResponseDto<ReadPermissionDto>.
   */
  @TryCatch()
  async paginatePermissions(
    params: PaginationParamsDto,
  ): Promise<PaginationResponseDto<ReadPermissionDto>> {
    return await this.permissionRepository.paginatePermissions(params);
  }

  /**
   * The function creates a permission using the provided data and returns the created permission.
   * @param createPermissionDto - The createPermissionDto parameter is an object that represents the
   * data needed to create a permission. It is of type DeepPartial<Permission>, which means it is a
   * partial representation of the Permission entity. This allows you to only provide the necessary
   * properties for creating a permission, without having to provide all the optional
   * @returns a Promise that resolves to a ReadPermissionDto object.
   */
  @TryCatch()
  async createPermission(createPermissionDto: DeepPartial<Permission>): Promise<ReadPermissionDto> {
    return await this.permissionRepository.createPermission(createPermissionDto);
  }

  /**
   * The function deletes a permission with the specified ID and returns a boolean indicating whether
   * the deletion was successful.
   * @param {number} id - The `id` parameter is a number that represents the unique identifier of the
   * permission that needs to be deleted.
   * @returns a Promise that resolves to a boolean value.
   */
  @TryCatch()
  async deletePermission(id: number): Promise<boolean> {
    return await this.permissionRepository.deletePermission(id);
  }
}
