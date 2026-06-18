import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Student } from '../../students/entities/student.entity';

@Entity()
export class Statement {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  studentId!: string;

  @ManyToOne(() => Student)
  student!: Student;

  @Column()
  classId!: string;

  @Column()
  academicYear!: string;

  @Column()
  term!: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
  openingBalance!: number;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  charges!: number;

  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
  payments!: number;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  closingBalance!: number;

  @Column({ nullable: true })
  notes?: string;

  @CreateDateColumn()
  generatedAt!: Date;
}
