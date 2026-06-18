import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { IsString, IsNotEmpty, IsEnum, IsOptional } from 'class-validator';
import { AttendanceSession } from './attendance-session.entity';
import { AttendanceReason } from './attendance-reason.entity';

export enum AttendanceStatus {
  PRESENT = 'present',
  ABSENT = 'absent',
  LATE = 'late',
  EXCUSED = 'excused',
  EARLY_DEPARTURE = 'early_departure',
}

@Entity('attendance')
@Index(['schoolId', 'studentId', 'sessionId'])
export class Attendance {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  @IsString()
  @IsNotEmpty()
  schoolId!: string;

  @Column()
  @IsString()
  @IsNotEmpty()
  studentId!: string;

  @Column()
  @IsNotEmpty()
  sessionId!: string;

  @ManyToOne(() => AttendanceSession, (session) => session.records)
  @JoinColumn({ name: 'sessionId' })
  session!: AttendanceSession;

  @Column({ type: 'simple-enum', enum: AttendanceStatus })
  @IsEnum(AttendanceStatus)
  status!: AttendanceStatus;

  @Column({ nullable: true })
  @IsOptional()
  reasonId?: string;

  @ManyToOne(() => AttendanceReason)
  @JoinColumn({ name: 'reasonId' })
  reason?: AttendanceReason;

  @Column({ type: 'text', nullable: true })
  @IsOptional()
  notes?: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}