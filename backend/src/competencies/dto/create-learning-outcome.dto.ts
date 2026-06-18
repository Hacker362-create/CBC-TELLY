import { IsString, IsNotEmpty } from 'class-validator';

export class CreateLearningOutcomeDto {
  @IsString()
  @IsNotEmpty()
  description!: string;

  @IsString()
  @IsNotEmpty()
  code!: string;

  @IsString()
  @IsNotEmpty()
  subStrandId!: string;
}
