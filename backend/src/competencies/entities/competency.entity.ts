import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
} from 'class-validator';

export enum CompetencyType {
  STRAND = 'strand',
  SUB_STRAND = 'sub_strand',
}

@Entity('competencies')
@Index(['schoolId', 'grade', 'subject'])
@Index(['code'])
export class Competency {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  @IsString()
  @IsNotEmpty()
  name!: string;

  @Column()
  @IsString()
  @IsNotEmpty()
  code!: string;

  @Column({ type: 'text', nullable: true })
  @IsOptional()
  @IsString()
  description?: string;

  @Column({ type: 'simple-enum', enum: CompetencyType })
  @IsEnum(CompetencyType)
  type!: CompetencyType;

  @Column()
  @IsString()
  @IsNotEmpty()
  subject!: string;

  @Column()
  @IsString()
  @IsNotEmpty()
  grade!: string;

  @Column()
  @IsString()
  @IsNotEmpty()
  curriculum!: string;

  @Column({ nullable: true })
  @IsOptional()
  @IsString()
  parentId?: string;

  @Column()
  @IsString()
  @IsNotEmpty()
  schoolId!: string;

  @Column({ type: 'simple-json', nullable: true })
  learningOutcomes?: string[];

  @Column({ type: 'simple-json', nullable: true })
  rubric?: Record<string, any>;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
