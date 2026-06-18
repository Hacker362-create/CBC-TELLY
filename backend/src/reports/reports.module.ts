import { Module } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { ReportsController } from './reports.controller';
import { CompetenciesModule } from '../competencies/competencies.module';
import { AttendanceModule } from '../attendance/attendance.module';
import { StudentsModule } from '../students/students.module';

@Module({
    imports: [CompetenciesModule, AttendanceModule, StudentsModule],
    controllers: [ReportsController],
    providers: [ReportsService],
})
export class ReportsModule { }
