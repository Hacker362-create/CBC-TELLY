import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, CreateDateColumn } from 'typeorm';
import { Teacher } from '../../teachers/entities/teacher.entity';

@Entity()
export class MarketplaceResource {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column()
    title!: string;

    @Column({ type: 'text' })
    description!: string;

    @Column()
    type!: 'lesson_plan' | 'rubric' | 'content';

    @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
    price!: number;

    @Column()
    authorId!: string;

    @ManyToOne(() => Teacher)
    author!: Teacher;

    @Column({ nullable: true })
    fileUrl?: string;

    @CreateDateColumn()
    createdAt!: Date;
}
