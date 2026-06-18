import { IsString, IsArray, IsEnum, IsNotEmpty, IsUUID, IsOptional, IsInt, Min, Max, IsDateString } from 'class-validator';
import { AttendanceStatus } from '../entities/attendance.entity';

export class BulkAttendanceItemDto {
    @IsUUID()
    @IsNotEmpty()
    studentId!: string;

    @IsEnum(AttendanceStatus)
    @IsNotEmpty()
    status!: AttendanceStatus;

    @IsUUID()
    @IsOptional()
    reasonId?: string;

    @IsString()
    @IsOptional()
    notes?: string;
}

export class BulkAttendanceDto {
    @IsUUID()
    @IsNotEmpty()
    classId!: string;

    @IsUUID()
    @IsNotEmpty()
    schoolId!: string;

    @IsDateString()
    @IsNotEmpty()
    date!: string;

    @IsInt()
    @IsOptional()
    @Min(1)
    @Max(3)
    term?: number;

    @IsString()
    @IsOptional()
    academicYear?: string;

    @IsArray()
    @IsNotEmpty()
    records!: BulkAttendanceItemDto[];
}
