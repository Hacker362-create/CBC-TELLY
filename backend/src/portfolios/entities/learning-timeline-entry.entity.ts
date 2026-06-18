import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Student } from '../../students/entities/student.entity';

export enum EntryType {
    ASSESSMENT = 'assessment',
    AWARD = 'award',
    PROJECT = 'project',
    CERTIFICATE = 'certificate',
    OBSERVATION = 'observation',
}

@Entity()
export class LearningTimelineEntry {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    studentId!: string;

    @ManyToOne(() => Student)
    student!: Student;

    @Column({ type: 'simple-enum', enum: EntryType })
    type!: EntryType;

    @Column()
    title!: string;

    @Column({ type: 'text', nullable: true })
    description?: string;

    @Column({ type: 'simple-json', nullable: true })
    metadata?: any;

    @Column()
    academicYear!: string;

    @Column()
    term!: number;

    @CreateDateColumn()
    date!: Date;
}
