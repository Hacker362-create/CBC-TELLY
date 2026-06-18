import { IsOptional, IsString, IsInt } from 'class-validator';
import { CreateClassDto } from './create-class.dto';

export class UpdateClassDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsInt()
  year?: number;

  @IsOptional()
  @IsInt()
  schoolId?: number;
}
