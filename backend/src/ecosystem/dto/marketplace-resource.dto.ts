import { IsIn, IsNumber, IsOptional, IsString } from 'class-validator';

export class MarketplaceResourceDto {
  @IsString()
  title!: string;

  @IsString()
  description!: string;

  @IsIn(['lesson_plan', 'rubric', 'content'])
  type!: 'lesson_plan' | 'rubric' | 'content';

  @IsNumber()
  price!: number;

  @IsString()
  authorId!: string;

  @IsOptional()
  @IsString()
  fileUrl?: string;
}

export class BrowseMarketplaceQueryDto {
  @IsOptional()
  @IsIn(['lesson_plan', 'rubric', 'content'])
  type?: 'lesson_plan' | 'rubric' | 'content';
}
