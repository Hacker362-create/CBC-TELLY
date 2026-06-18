import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { SyncService } from './sync.service';
import { SyncAssessmentRecordsDto, SyncAttendanceRecordsDto } from './dto/sync-records.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Sync (Offline Mode)')
@Controller('sync')
@UseGuards(JwtAuthGuard, RolesGuard)
export class SyncController {
    constructor(private readonly syncService: SyncService) { }

    @Post('attendance')
    @Roles('teacher')
    syncAttendance(@Body() dto: SyncAttendanceRecordsDto) {
        return this.syncService.syncAttendance(dto.records);
    }

    @Post('assessments')
    @Roles('teacher')
    syncAssessments(@Body() dto: SyncAssessmentRecordsDto) {
        return this.syncService.syncAssessments(dto.records);
    }
}
