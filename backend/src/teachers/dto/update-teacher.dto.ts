import { IsOptional, IsString, IsEmail, IsInt, IsNumber, IsDateString, Min, Max } from 'class-validator';

export class UpdateTeacherDto {
  @IsOptional()
  @IsString()
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string;

  @IsOptional()
  @IsEmail()
  email?: string;

  @IsOptional()
  @IsInt()
  schoolId?: number;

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
