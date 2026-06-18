import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToMany,
  Index,
} from 'typeorm';
import { SubStrand } from './sub-strand.entity';

@Entity('strands')
@Index(['schoolId', 'grade', 'subject'])
export class Strand {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @Column()
  code!: string;

  @Column()
  subject!: string;

  @Column()
  grade!: string;

  @Column()
  schoolId!: string;

  @OneToMany(() => SubStrand, (subStrand) => subStrand.strand)
  subStrands!: SubStrand[];
}
