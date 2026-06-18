import { IsString, IsInt, IsOptional } from 'class-validator';

export class CreateStatementDto {
  @IsString()
  studentId!: string;

  @IsOptional()
  @IsString()
  classId?: string;

  @IsString()
  academicYear!: string;

  @IsInt()
  term!: number;

  @IsOptional()
  @IsString()
  notes?: string;
}

export class FindStatementsDto {
  @IsOptional()
  @IsString()
  studentId?: string;

  @IsOptional()
  @IsString()
  classId?: string;

  @IsOptional()
  @IsString()
  academicYear?: string;

  @IsOptional()
  @IsInt()
  term?: number;
}
