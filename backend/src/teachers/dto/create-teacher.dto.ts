import { IsString, IsEmail, IsInt, IsOptional, IsNumber, IsDateString, Min, Max } from 'class-validator';

export class CreateTeacherDto {
  @IsString()
  firstName!: string;

  @IsString()
  lastName!: string;

  @IsEmail()
  email!: string;

  @IsInt()
  schoolId!: number;

  @IsOptional()
  @IsInt({ each: true })
  classIds?: number[];

  @IsOptional()
  @IsNumber()
  workloadHours?: number;

  @IsOptional()
  @IsNumber()
  maxWorkloadHours?: number;

  @IsOptional()
  @IsString()
  workloadNotes?: string;

  @IsOptional()
  @Min(0)
  @Max(5)
  @IsNumber()
  performanceRating?: number;

  @IsOptional()
  @IsString()
  performanceNotes?: string;

  @IsOptional()
  @IsDateString()
  lastReviewDate?: string;

  @IsOptional()
  @IsInt()
  lastReviewTerm?: number;

  @IsOptional()
  @IsInt()
  lastReviewYear?: number;
}
