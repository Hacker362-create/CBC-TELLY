import { IsString, IsArray, IsEnum, IsNotEmpty, IsUUID, IsOptional, IsInt, Min, Max } from 'class-validator';
import { AssessmentStatus } from '../entities/competency-assessment.entity';

export class BulkAssessmentItemDto {
    @IsUUID()
    @IsNotEmpty()
    studentId!: string;

    @IsEnum(AssessmentStatus)
    @IsNotEmpty()
    status!: AssessmentStatus;

    @IsString()
    @IsOptional()
    teacherObservation?: string;
}

export class BulkAssessmentDto {
    @IsUUID()
    @IsNotEmpty()
    learningOutcomeId!: string;

    @IsUUID()
    @IsNotEmpty()
    schoolId!: string;

    @IsUUID()
    @IsNotEmpty()
    teacherId!: string;

    @IsInt()
    @Min(1)
    @Max(3)
    term!: number;

    @IsString()
    @IsNotEmpty()
    academicYear!: string;

    @IsArray()
    @IsNotEmpty()
    assessments!: BulkAssessmentItemDto[];
}
