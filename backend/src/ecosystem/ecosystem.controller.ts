import { Controller, Get, Post, Body, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { EcosystemService } from './ecosystem.service';
import { BrowseMarketplaceQueryDto, MarketplaceResourceDto } from './dto/marketplace-resource.dto';
import { PredictRiskDto } from './dto/predict-risk.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Ecosystem')
@Controller('ecosystem')
@UseGuards(JwtAuthGuard, RolesGuard)
export class EcosystemController {
    constructor(private readonly ecosystemService: EcosystemService) { }

    @Post('predict-risk')
    @Roles('admin', 'teacher')
    predictRisk(@Body() dto: PredictRiskDto) {
        return this.ecosystemService.predictStudentRisk(dto.studentData);
    }

    @Get('marketplace')
    @Roles('admin', 'teacher')
    browseMarketplace(@Query() query: BrowseMarketplaceQueryDto) {
        return this.ecosystemService.browseMarketplace(query.type);
    }

    @Post('marketplace/publish')
    @Roles('teacher')
    publishResource(@Body() dto: MarketplaceResourceDto) {
        return this.ecosystemService.publishResource(dto);
    }
}
