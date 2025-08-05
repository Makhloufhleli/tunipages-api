import { TryCatch } from '@app/decorators/try-catch.decorator';
import { BusinessSector } from '@app/entities/BusinessSector';
import {
  BUSINESS_SECTOR_REPOSITORY,
  IBusinessSectorRepository,
} from '@app/modules/business-sector/business-sector-repository.interface';
import { IBusinessSectorService } from '@app/modules/business-sector/business-sector-service.interface';
import { CreateBusinessSectorDto } from '@app/modules/business-sector/dto/create-business-sector.dto';
import { ReadBusinessSectorDto } from '@app/modules/business-sector/dto/read-business-sector.dto';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';
import { Mapper } from '@automapper/core';
import { InjectMapper } from '@automapper/nestjs';
import { Inject, Injectable } from '@nestjs/common';

@Injectable()
export class BusinessSectorService implements IBusinessSectorService {
  @Inject(BUSINESS_SECTOR_REPOSITORY)
  private readonly businesssectorRepository: IBusinessSectorRepository;

  @InjectMapper()
  private readonly classMapper: Mapper;

  @TryCatch()
  async createBusinessSector(
    createBusinessSectorDto: CreateBusinessSectorDto,
  ): Promise<ReadBusinessSectorDto> {
    return await this.classMapper.mapAsync(
      await this.businesssectorRepository.createBusinessSector(
        await this.classMapper.mapAsync(
          createBusinessSectorDto,
          CreateBusinessSectorDto,
          BusinessSector,
        ),
      ),
      BusinessSector,
      ReadBusinessSectorDto,
    );
  }

  @TryCatch()
  async paginateBusinessSectors(
    params: PaginationParamsDto,
  ): Promise<PaginationResponseDto<ReadBusinessSectorDto>> {
    const data = await this.businesssectorRepository.paginateActivities(params);
    const mappedResults = await this.classMapper.mapArrayAsync(
      data.results,
      BusinessSector,
      ReadBusinessSectorDto,
    );
    return {
      ...data,
      results: mappedResults,
    };
  }
}
