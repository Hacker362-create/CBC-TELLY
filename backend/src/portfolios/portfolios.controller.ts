import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { PortfoliosService } from './portfolios.service';
import { CreateLearningTimelineEntryDto } from './dto/create-learning-timeline-entry.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { MultiTenantGuard } from '../common/guards/multi-tenant.guard';

@ApiTags('Portfolios')
@Controller('portfolios')
@UseGuards(JwtAuthGuard, RolesGuard, MultiTenantGuard)
export class PortfoliosController {
    constructor(private readonly portfoliosService: PortfoliosService) { }

    @Post('entries')
    @Roles('teacher', 'admin')
    @ApiOperation({ summary: 'Add a new portfolio entry' })
    addEntry(@Body() dto: CreateLearningTimelineEntryDto) {
        return this.portfoliosService.addEntry(dto);
    }

    @Get('student/:id/timeline')
    @Roles('admin', 'teacher', 'parent')
    @ApiOperation({ summary: 'Get student portfolio timeline' })
    getTimeline(@Param('id') studentId: string) {
        return this.portfoliosService.getTimeline(studentId);
    }

    @Get('student/:id/analytics')
    @Roles('admin', 'teacher', 'parent')
    @ApiOperation({ summary: 'Get student growth analytics' })
    getAnalytics(@Param('id') studentId: string) {
        return this.portfoliosService.getGrowthAnalytics(studentId);
    }
}
