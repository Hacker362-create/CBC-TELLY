import { Controller, Get, Post, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AcademicService } from './academic.service';
import { CreateTimetableEntryDto } from './dto/create-timetable-entry.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Academic')
@Controller('academic')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AcademicController {
    constructor(private readonly academicService: AcademicService) { }

    @Post('timetable')
    @Roles('admin')
    addEntry(@Body() dto: CreateTimetableEntryDto) {
        return this.academicService.addTimetableEntry(dto);
    }

    @Get('class/:id/timetable')
    @Roles('admin', 'teacher', 'parent', 'student')
    getClassTimetable(@Param('id') classId: string) {
        return this.academicService.getClassTimetable(classId);
    }

    @Get('teacher/:id/schedule')
    @Roles('admin', 'teacher')
    getTeacherSchedule(@Param('id') teacherId: string) {
        return this.academicService.getTeacherSchedule(teacherId);
    }
}
