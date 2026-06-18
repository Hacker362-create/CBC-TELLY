import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Student } from '../../students/entities/student.entity';

export enum PaymentMethod {
    CASH = 'cash',
    MPESA = 'mpesa',
    BANK_TRANSFER = 'bank_transfer',
    CHEQUE = 'cheque',
}

@Entity()
export class FeePayment {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    studentId!: string;

    @ManyToOne(() => Student)
    student!: Student;

    @Column({ type: 'decimal', precision: 12, scale: 2 })
    amount!: number;

    @Column({ type: 'simple-enum', enum: PaymentMethod })
    method!: PaymentMethod;

    @Column({ nullable: true })
    transactionReference?: string; // M-Pesa Receipt Number

    @Column({ default: false })
    isReconciled!: boolean;

    @CreateDateColumn()
    paymentDate!: Date;

    @Column({ type: 'simple-json', nullable: true })
    mpesaCallbackData?: any;
}
