import { IsOptional, IsString, IsNumber, IsEnum, IsArray, IsInt } from 'class-validator';
import { PaginationDto } from '../../common/dto/pagination.dto';
import { AdmissionStatus } from '../entities/student.entity';

export class StudentFilterDto extends PaginationDto {
  @IsOptional()
  @IsNumber()
  classId?: number;

  @IsOptional()
  @IsNumber()
  year?: number;

  @IsOptional()
  @IsString()
  status?: string;

  @IsOptional()
  @IsEnum(AdmissionStatus)
  admissionStatus?: AdmissionStatus;
}

export class BulkStudentOperationDto {
  @IsArray()
  @IsInt({ each: true })
  studentIds!: number[];

  @IsOptional()
  @IsString()
  reason?: string;
}

export class BulkPromoteStudentDto extends BulkStudentOperationDto {
  @IsInt()
  newClassId!: number;
}

export class BulkTransferStudentDto extends BulkStudentOperationDto {
  @IsInt()
  newSchoolId!: number;
}
