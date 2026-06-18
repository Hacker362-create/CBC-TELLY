import { IsOptional, IsString, IsInt, IsDateString, IsEnum } from 'class-validator';
import { AdmissionStatus } from '../entities/student.entity';

export class UpdateStudentDto {
  @IsOptional()
  @IsString()
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string;

  @IsOptional()
  @IsDateString()
  dateOfBirth?: string;

  @IsOptional()
  @IsString()
  guardianContact?: string;

  @IsOptional()
  @IsString()
  admissionNumber?: string;

  @IsOptional()
  @IsEnum(AdmissionStatus)
  admissionStatus?: AdmissionStatus;

  @IsOptional()
  @IsString()
  transferNotes?: string;

  @IsOptional()
  @IsString()
  promotionNotes?: string;

  @IsOptional()
  @IsInt()
  classId?: number;
}
