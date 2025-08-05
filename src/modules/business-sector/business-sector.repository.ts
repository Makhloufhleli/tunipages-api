import { TryCatch } from '@app/decorators/try-catch.decorator';
import { BusinessSector } from '@app/entities/BusinessSector';
import { IBusinessSectorRepository } from '@app/modules/business-sector/business-sector-repository.interface';
import { BaseRepository } from '@app/shared/base.repository';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';
import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';

@Injectable()
export class BusinessSectorRepository
  extends BaseRepository<BusinessSector>
  implements IBusinessSectorRepository
{
  constructor(private readonly dataSource: DataSource) {
    super(BusinessSector, dataSource);
  }
  @TryCatch()
  async createBusinessSector(businesssector: BusinessSector): Promise<BusinessSector> {
    return await this.save(businesssector);
  }

  @TryCatch()
  async paginateActivities(
    params: PaginationParamsDto,
  ): Promise<PaginationResponseDto<BusinessSector>> {
    return await this.paginate(
      this.createQueryBuilder('businessSector')
        .leftJoinAndSelect('businessSector.activities', 'activities')
        .andWhere((qb) => {
          if (params.keyword) {
            qb.where(`businessSector.name LIKE :keyword`).orWhere(
              `EXISTS (SELECT 1 FROM activity a WHERE a.sectorId = businessSector.id AND a.name LIKE :keyword)`,
            );
          } else {
            qb.where('true');
          }
        })
        .setParameter('keyword', `%${params.keyword}%`),
      params,
      'businessSector',
    );
  }
}
