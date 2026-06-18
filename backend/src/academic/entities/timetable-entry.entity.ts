import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Class } from '../../classes/entities/class.entity';
import { Teacher } from '../../teachers/entities/teacher.entity';

@Entity()
export class TimetableEntry {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    classId!: string;

    @ManyToOne(() => Class)
    class!: Class;

    @Column()
    teacherId!: string;

    @ManyToOne(() => Teacher)
    teacher!: Teacher;

    @Column()
    subject!: string;

    @Column()
    dayOfWeek!: string; // e.g., 'Monday'

    @Column()
    startTime!: string; // e.g., '08:00'

    @Column()
    endTime!: string; // e.g., '08:40'

    @Column({ nullable: true })
    room?: string;
}
