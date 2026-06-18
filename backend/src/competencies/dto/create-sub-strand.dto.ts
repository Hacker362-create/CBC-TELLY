import { IsString, IsNotEmpty } from 'class-validator';

export class CreateSubStrandDto {
  @IsString()
  @IsNotEmpty()
  name!: string;

  @IsString()
  @IsNotEmpty()
  code!: string;

  @IsString()
  @IsNotEmpty()
  strandId!: string;
}
