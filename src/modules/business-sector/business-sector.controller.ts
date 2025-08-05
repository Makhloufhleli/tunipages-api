import {
  BUSINESS_SECTOR_SERVICE,
  IBusinessSectorService,
} from '@app/modules/business-sector/business-sector-service.interface';
import { CreateBusinessSectorDto } from '@app/modules/business-sector/dto/create-business-sector.dto';
import { PaginationParamsDto } from '@app/shared/dto/common.pagination-params.dto';
import { Body, Controller, Get, Inject, Post, Query } from '@nestjs/common';
import { ApiSecurity, ApiTags } from '@nestjs/swagger';

@Controller('business-sector')
@ApiTags('business-sector')
@ApiSecurity('JWT-auth')
export class BusinessSectorController {
  @Inject(BUSINESS_SECTOR_SERVICE)
  private readonly businesssectorService: IBusinessSectorService;

  @Post()
  createBusinessSector(@Body() createBusinessSectorDto: CreateBusinessSectorDto) {
    return this.businesssectorService.createBusinessSector(createBusinessSectorDto);
  }

  @Get()
  paginateBusinessSectors(@Query() params: PaginationParamsDto) {
    return this.businesssectorService.paginateBusinessSectors(params);
  }
}
