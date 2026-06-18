import { IsEnum, IsNotEmpty, IsNumber, IsObject, IsOptional, IsString } from 'class-validator';
import { EntryType } from '../entities/learning-timeline-entry.entity';

export class CreateLearningTimelineEntryDto {
  @IsString()
  @IsNotEmpty()
  studentId!: string;

  @IsEnum(EntryType)
  @IsNotEmpty()
  type!: EntryType;

  @IsString()
  @IsNotEmpty()
  title!: string;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsObject()
  metadata?: Record<string, unknown>;

  @IsString()
  @IsNotEmpty()
  academicYear!: string;

  @IsNumber()
  term!: number;
}
