import { IsOptional, IsInt, IsNumber, IsString } from 'class-validator';

export class UpdateTeacherWorkloadDto {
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
}
