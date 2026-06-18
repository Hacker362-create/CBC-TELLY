import { IsOptional, IsString } from 'class-validator';

export class CreateTimetableEntryDto {
  @IsString()
  classId!: string;

  @IsString()
  teacherId!: string;

  @IsString()
  subject!: string;

  @IsString()
  dayOfWeek!: string;

  @IsString()
  startTime!: string;

  @IsString()
  endTime!: string;

  @IsOptional()
  @IsString()
  room?: string;
}
