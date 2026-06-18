import { IsObject } from 'class-validator';

export class PredictRiskDto {
  @IsObject()
  studentData!: Record<string, unknown>;
}
