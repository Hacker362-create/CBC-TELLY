import { IsObject, IsString, IsNotEmpty, IsIn } from 'class-validator';

export class GenerateLessonPlanDto {
  @IsString()
  @IsNotEmpty()
  grade!: string;

  @IsString()
  @IsNotEmpty()
  subject!: string;

  @IsString()
  @IsNotEmpty()
  strand!: string;

  @IsString()
  @IsNotEmpty()
  subStrand!: string;

  @IsString()
  @IsNotEmpty()
  learningOutcome!: string;
}

export class GenerateAssessmentDto {
  @IsString()
  @IsNotEmpty()
  grade!: string;

  @IsString()
  @IsNotEmpty()
  subject!: string;

  @IsString()
  @IsNotEmpty()
  learningOutcome!: string;

  @IsIn(['rubric', 'checklist', 'test'])
  @IsNotEmpty()
  type!: 'rubric' | 'checklist' | 'test';
}

export class GenerateReportCommentsDto {
  @IsString()
  @IsNotEmpty()
  instruction!: string;

  @IsObject()
  studentData!: Record<string, unknown>;
}
