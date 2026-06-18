import { IsString, IsInt, IsOptional, IsDateString, IsEnum } from 'class-validator';
import { AdmissionStatus } from '../entities/student.entity';

export class CreateStudentDto {
  @IsString()
  firstName!: string;

  @IsString()
  lastName!: string;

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

  @IsInt()
  classId!: number;
}
