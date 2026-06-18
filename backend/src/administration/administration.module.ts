import { Module } from '@nestjs/common';
import { ClassesModule } from '../classes/classes.module';
import { SchoolsModule } from '../schools/schools.module';
import { StudentsModule } from '../students/students.module';
import { TeachersModule } from '../teachers/teachers.module';

@Module({
  imports: [SchoolsModule, ClassesModule, TeachersModule, StudentsModule],
  exports: [SchoolsModule, ClassesModule, TeachersModule, StudentsModule],
})
export class AdministrationModule {}
