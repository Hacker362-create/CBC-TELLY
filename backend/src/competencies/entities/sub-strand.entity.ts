import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    OneToMany,
    JoinColumn,
} from 'typeorm';
import { Strand } from './strand.entity';
import { LearningOutcome } from './learning-outcome.entity';

@Entity('sub_strands')
export class SubStrand {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    name!: string;

    @Column()
    code!: string;

    @Column()
    strandId!: string;

    @ManyToOne(() => Strand, (strand) => strand.subStrands)
    @JoinColumn({ name: 'strandId' })
    strand!: Strand;

    @OneToMany(() => LearningOutcome, (outcome) => outcome.subStrand)
    learningOutcomes!: LearningOutcome[];
}
