import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('attendance_reasons')
export class AttendanceReason {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    code!: string;

    @Column()
    label!: string;

    @Column({ type: 'text', nullable: true })
    description?: string;

    @Column({ default: true })
    isActive!: boolean;
}
