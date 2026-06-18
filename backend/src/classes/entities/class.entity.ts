import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { School } from '../../schools/entities/school.entity';

@Entity()
export class Class {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  name!: string;

  @Column()
  year!: number;

  @ManyToOne(() => School, (school) => school.id, { onDelete: 'CASCADE' })
  school!: School;
}