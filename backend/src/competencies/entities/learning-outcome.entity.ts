import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    JoinColumn,
} from 'typeorm';
import { SubStrand } from './sub-strand.entity';

@Entity('learning_outcomes')
export class LearningOutcome {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({ type: 'text' })
    description!: string;

    @Column()
    code!: string;

    @Column()
    subStrandId!: string;

    @ManyToOne(() => SubStrand, (subStrand) => subStrand.learningOutcomes)
    @JoinColumn({ name: 'subStrandId' })
    subStrand!: SubStrand;
}
