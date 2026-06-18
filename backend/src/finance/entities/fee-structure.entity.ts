import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { School } from '../../schools/entities/school.entity';
import { Class } from '../../classes/entities/class.entity';

@Entity()
export class FeeStructure {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    schoolId!: string;

    @ManyToOne(() => School)
    school!: School;

    @Column()
    classId!: string;

    @ManyToOne(() => Class)
    class!: Class;

    @Column()
    academicYear!: string;

    @Column()
    term!: number;

    @Column({ type: 'decimal', precision: 12, scale: 2 })
    tuitionFee!: number;

    @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
    transportFee!: number;

    @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
    mealsFee!: number;

    @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
    activityFee!: number;
}
