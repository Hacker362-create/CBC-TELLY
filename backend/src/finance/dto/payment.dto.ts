import { IsNumber, IsString, Min } from 'class-validator';

export class CreateFeeStructureDto {
  @IsString()
  schoolId!: string;

  @IsString()
  classId!: string;

  @IsString()
  academicYear!: string;

  @IsNumber()
  term!: number;

  @IsNumber()
  @Min(0)
  tuitionFee!: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  transportFee?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  mealsFee?: number;

  @IsOptional()
  @IsNumber()
  @Min(0)
  activityFee?: number;
}

export class RecordPaymentDto {
  @IsString()
  studentId!: string;

  @IsNumber()
  @Min(0)
  amount!: number;

  @IsString()
  method!: string;

  @IsOptional()
  @IsString()
  transactionReference?: string;

  @IsOptional()
  mpesaCallbackData?: Record<string, unknown>;
}

export class QueryMpesaDto {
  @IsString()
  checkoutRequestId!: string;
}
