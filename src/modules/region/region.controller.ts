import { CreateRegionDto } from '@app/modules/region/dto/create-region.dto';
import { ReadRegionDto } from '@app/modules/region/dto/read-region.dto';
import {
  IRegionService,
  REGION_SERVICE,
} from '@app/modules/region/interfaces/region-service.interface';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { PaginationResponseDto } from '@app/shared/dto/common.pagination-response.dto';
import { Body, Controller, Get, Inject, Post, Query } from '@nestjs/common';
import { ApiSecurity, ApiTags } from '@nestjs/swagger';

@Controller('region')
@ApiSecurity('JWT-auth')
@ApiTags('regions')
export class RegionController {
  @Inject(REGION_SERVICE)
  private readonly regionService: IRegionService;

  @Get()
  async paginateRegions(
    @Query() params: PaginationParamsDto,
  ): Promise<PaginationResponseDto<ReadRegionDto>> {
    return await this.regionService.paginateRegions(params);
  }

  @Post()
  async createRegion(@Body() createRegionDto: CreateRegionDto): Promise<ReadRegionDto> {
    return await this.regionService.createRegion(createRegionDto);
  }
}
