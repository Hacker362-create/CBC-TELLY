import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, ManyToMany, JoinTable } from 'typeorm';
import { School } from '../../schools/entities/school.entity';
import { Class } from '../../classes/entities/class.entity';

@Entity()
export class Teacher {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  firstName!: string;

  @Column()
  lastName!: string;

  @Column({ unique: true })
  email!: string;

  @ManyToOne(() => School, (school) => school.id, { onDelete: 'CASCADE' })
  school!: School;

  @ManyToMany(() => Class, (cls) => cls.id)
  @JoinTable()
  classes!: Class[];

  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  workloadHours?: number;

  @Column({ type: 'decimal', precision: 6, scale: 2, nullable: true })
  maxWorkloadHours?: number;

  @Column({ nullable: true })
  workloadNotes?: string;

  @Column({ nullable: true })
  lastWorkloadUpdatedAt?: Date;

  @Column({ type: 'decimal', precision: 4, scale: 2, nullable: true })
  performanceRating?: number;

  @Column({ nullable: true })
  performanceNotes?: string;

  @Column({ type: 'date', nullable: true })
  lastReviewDate?: string;

  @Column({ nullable: true })
  lastReviewTerm?: number;

  @Column({ nullable: true })
  lastReviewYear?: number;
}
