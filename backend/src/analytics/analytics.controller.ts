import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Analytics HQ')
@Controller('analytics-hq')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AnalyticsController {
    constructor(private readonly analyticsService: AnalyticsService) { }

    @Get('national-heatmap')
    @Roles('admin') // Only HQ Admins
    getNationalHeatmap() {
        return this.analyticsService.getNationalHeatmap();
    }

    @Get('county')
    @Roles('admin')
    getCounty(@Query('name') countyName: string) {
        return this.analyticsService.getCountyAnalytics(countyName);
    }

    @Get('readiness')
    @Roles('admin')
    getReadiness() {
        return this.analyticsService.getCBCReadiness();
    }

    @Get('stats')
    @Roles('admin')
    @ApiOperation({ summary: 'Dashboard stats (students, teachers, attendance, finance)' })
    getStats() {
        return this.analyticsService.getStats();
    }
}
