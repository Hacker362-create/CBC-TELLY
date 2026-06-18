import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity()
export class School {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ unique: true })
  name!: string;

  @Column({ nullable: true })
  address?: string;

  @Column({ nullable: true })
  contactInfo?: string;
}