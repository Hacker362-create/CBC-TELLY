import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
} from 'typeorm';

export enum EvidenceType {
    IMAGE = 'image',
    AUDIO = 'audio',
    VIDEO = 'video',
    DOCUMENT = 'document',
    TEACHER_NOTE = 'teacher_note',
}

@Entity('assessment_evidence')
export class AssessmentEvidence {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    assessmentId!: string;

    @Column({ type: 'simple-enum', enum: EvidenceType })
    type!: EvidenceType;

    @Column()
    url!: string;

    @Column({ type: 'text', nullable: true })
    description?: string;

    @CreateDateColumn()
    createdAt!: Date;
}
