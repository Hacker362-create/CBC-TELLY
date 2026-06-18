import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Student } from '../../students/entities/student.entity';
import { FeePayment, PaymentMethod } from './fee-payment.entity';
import { Invoice } from './invoice.entity';

@Entity()
export class Receipt {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  studentId!: string;

  @ManyToOne(() => Student)
  student!: Student;

  @Column()
  paymentId!: string;

  @ManyToOne(() => FeePayment)
  payment!: FeePayment;

  @Column({ nullable: true })
  invoiceId?: string;

  @ManyToOne(() => Invoice, { nullable: true })
  invoice?: Invoice | null;

  @Column({ type: 'varchar', length: 32, unique: true })
  receiptNumber!: string;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  amount!: number;

  @Column({ type: 'simple-enum', enum: PaymentMethod })
  method!: PaymentMethod;

  @Column({ nullable: true })
  transactionReference?: string;

  @Column({ nullable: true })
  notes?: string;

  @CreateDateColumn()
  issuedAt!: Date;
}
