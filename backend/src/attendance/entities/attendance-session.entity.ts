import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    ManyToOne,
    JoinColumn,
    OneToMany,
} from 'typeorm';
import { School } from '../../schools/entities/school.entity';
import { Class } from '../../classes/entities/class.entity';
import { Attendance } from './attendance.entity';

@Entity('attendance_sessions')
export class AttendanceSession {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({ type: 'date' })
    date!: Date;

    @Column()
    schoolId!: string;

    @ManyToOne(() => School)
    @JoinColumn({ name: 'schoolId' })
    school!: School;

    @Column()
    classId!: string;

    @ManyToOne(() => Class)
    @JoinColumn({ name: 'classId' })
    class!: Class;

    @Column({ nullable: true })
    term?: number;

    @Column({ nullable: true })
    academicYear?: string;

    @OneToMany(() => Attendance, (attendance) => attendance.session)
    records!: Attendance[];

    @CreateDateColumn()
    createdAt!: Date;
}
