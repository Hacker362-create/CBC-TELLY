import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  Index,
} from 'typeorm';
import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  IsDateString,
} from 'class-validator';
import { LearningOutcome } from './learning-outcome.entity';

// Since CompetencyType/Status moved to simple-enum or strings, 
// we ensure the assessment uses compatible types.
export enum AssessmentStatus {
  EXCEEDING_EXPECTATION = 'exceeding_expectation',
  MEETING_EXPECTATION = 'meeting_expectation',
  APPROACHING_EXPECTATION = 'approaching_expectation',
  BELOW_EXPECTATION = 'below_expectation',
}

@Entity('competency_assessments')
@Index(['studentId', 'learningOutcomeId'])
@Index(['schoolId'])
export class CompetencyAssessment {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  @IsString()
  @IsNotEmpty()
  studentId!: string;

  @Column()
  @IsString()
  @IsNotEmpty()
  learningOutcomeId!: string;

  @ManyToOne(() => LearningOutcome)
  @JoinColumn({ name: 'learningOutcomeId' })
  learningOutcome!: LearningOutcome;

  @Column({ type: 'simple-enum', enum: AssessmentStatus, default: AssessmentStatus.MEETING_EXPECTATION })
  @IsEnum(AssessmentStatus)
  status!: AssessmentStatus;

  @Column({ type: 'text', nullable: true })
  @IsOptional()
  @IsString()
  teacherObservation?: string;

  @Column({ type: 'integer' })
  @IsNotEmpty()
  term!: number;

  @Column()
  @IsString()
  @IsNotEmpty()
  academicYear!: string;

  @Column()
  @IsString()
  @IsNotEmpty()
  schoolId!: string;

  @Column()
  @IsString()
  @IsNotEmpty()
  teacherId!: string;

  @Column({ type: 'date' })
  @IsDateString()
  assessmentDate!: Date;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
