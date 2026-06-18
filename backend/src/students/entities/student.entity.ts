import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Class } from '../../classes/entities/class.entity';

export enum AdmissionStatus {
  ACTIVE = 'active',
  ARCHIVED = 'archived',
  TRANSFERRED = 'transferred',
  GRADUATED = 'graduated',
}

export enum BulkOperationType {
  PROMOTE = 'promote',
  TRANSFER = 'transfer',
  ARCHIVE = 'archive',
  REACTIVATE = 'reactivate',
  GRADUATE = 'graduate',
}

export enum BulkOperationStatus {
  PENDING = 'pending',
  COMPLETED = 'completed',
  FAILED = 'failed',
  CANCELLED = 'cancelled',
}

@Entity()
export class Student {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  firstName!: string;

  @Column()
  lastName!: string;

  @Column({ type: 'date', nullable: true })
  dateOfBirth?: string;

  @Column({ nullable: true })
  guardianContact?: string;

  @Column({ nullable: true })
  admissionNumber?: string;

  @Column({ type: 'simple-enum', enum: AdmissionStatus, default: AdmissionStatus.ACTIVE })
  admissionStatus!: AdmissionStatus;

  @Column({ nullable: true })
  transferNotes?: string;

  @Column({ nullable: true })
  promotionNotes?: string;

  @Column({ type: 'simple-enum', enum: BulkOperationType, nullable: true })
  lastBulkOperation?: BulkOperationType;

  @Column({ type: 'simple-enum', enum: BulkOperationStatus, nullable: true })
  lastBulkOperationStatus?: BulkOperationStatus;

  @Column({ nullable: true })
  lastBulkOperationBatchId?: string;

  @Column({ nullable: true })
  lastBulkOperationAt?: Date;

  @Column({ nullable: true })
  lastBulkOperationNotes?: string;

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;

  @ManyToOne(() => Class, (cls) => cls.id, { onDelete: 'CASCADE' })
  class!: Class;
}
