import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn, UpdateDateColumn } from 'typeorm';
import { Student } from '../../students/entities/student.entity';
import { Class } from '../../classes/entities/class.entity';

export enum InvoiceStatus {
  DRAFT = 'draft',
  ISSUED = 'issued',
  PAID = 'paid',
  VOID = 'void',
}

@Entity()
export class Invoice {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  studentId!: string;

  @ManyToOne(() => Student)
  student!: Student;

  @Column()
  academicYear!: string;

  @Column()
  term!: number;

  @Column()
  classId!: string;

  @ManyToOne(() => Class)
  class!: Class;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  totalAmount!: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
  amountPaid!: number;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  balance!: number;

  @Column({ type: 'simple-enum', enum: InvoiceStatus, default: InvoiceStatus.ISSUED })
  status!: InvoiceStatus;

  @Column({ type: 'date', nullable: true })
  dueDate?: string;

  @Column({ nullable: true })
  notes?: string;

  @CreateDateColumn()
  issuedAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}
