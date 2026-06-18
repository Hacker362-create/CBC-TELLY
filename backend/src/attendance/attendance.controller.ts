import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { AttendanceService } from './attendance.service';
import { BulkAttendanceDto } from './dto/bulk-attendance.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { MultiTenantGuard } from '../common/guards/multi-tenant.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('attendance')
@UseGuards(JwtAuthGuard, RolesGuard, MultiTenantGuard)
export class AttendanceController {
  constructor(private readonly attendanceService: AttendanceService) { }

  @Post('bulk')
  @Roles('teacher', 'admin')
  bulkRecord(@Body() dto: BulkAttendanceDto) {
    return this.attendanceService.bulkRecord(dto);
  }

  @Get('report')
  @Roles('admin', 'teacher')
  getReport(
    @Query('schoolId') schoolId: string,
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    return this.attendanceService.getAttendanceReport(
      schoolId,
      new Date(startDate),
      new Date(endDate),
    );
  }

  @Get('at-risk')
  @Roles('admin')
  getAtRisk(@Query('schoolId') schoolId: string) {
    return this.attendanceService.getAtRiskLearners(schoolId);
  }

  @Get()
  @Roles('admin', 'teacher')
  findAll() {
    return this.attendanceService.findAll();
  }

  @Get('student/:id')
  @Roles('admin', 'teacher', 'parent')
  findByStudent(@Param('id') studentId: string) {
    return this.attendanceService.findByStudent(studentId);
  }
}