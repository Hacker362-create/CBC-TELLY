import { IsOptional, IsNumber, IsString, IsDateString, IsInt, Min, Max } from 'class-validator';

export class UpdateTeacherPerformanceDto {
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
