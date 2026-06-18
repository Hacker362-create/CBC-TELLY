import { IsArray, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { BulkAttendanceDto } from '../../attendance/dto/bulk-attendance.dto';
import { BulkAssessmentDto } from '../../competencies/dto/bulk-assessment.dto';

export class SyncAttendanceRecordsDto {
  @IsArray()
  @IsNotEmpty()
  @Type(() => BulkAttendanceDto)
  records!: BulkAttendanceDto[];
}

export class SyncAssessmentRecordsDto {
  @IsArray()
  @IsNotEmpty()
  @Type(() => BulkAssessmentDto)
  records!: BulkAssessmentDto[];
}

export class BrowseMarketplaceQueryDto {
  @IsOptional()
  @IsString()
  type?: string;
}
