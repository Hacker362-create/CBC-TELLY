import { IsString, IsInt } from 'class-validator';

export class CreateClassDto {
  @IsString()
  name!: string;

  @IsInt()
  year!: number;

  @IsInt()
  schoolId!: number;
}