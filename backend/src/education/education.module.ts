import { Module } from '@nestjs/common';
import { AcademicModule } from '../academic/academic.module';
import { AttendanceModule } from '../attendance/attendance.module';
import { CompetenciesModule } from '../competencies/competencies.module';

@Module({
  imports: [AcademicModule, AttendanceModule, CompetenciesModule],
  exports: [AcademicModule, AttendanceModule, CompetenciesModule],
})
export class EducationModule {}
