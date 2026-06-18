import { IsOptional, IsString } from 'class-validator';
import { CreateSchoolDto } from './create-school.dto';

export class UpdateSchoolDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  address?: string;

  @IsOptional()
  @IsString()
  contactInfo?: string;
}
