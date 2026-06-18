import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Class } from './entities/class.entity';
import { CreateClassDto } from './dto/create-class.dto';
import { UpdateClassDto } from './dto/update-class.dto';
import { SchoolsService } from '../schools/schools.service';

@Injectable()
export class ClassesService {
  constructor(
    @InjectRepository(Class)
    private readonly classRepo: Repository<Class>,
    private readonly schoolsService: SchoolsService,
  ) {}

  async create(createDto: CreateClassDto): Promise<Class> {
    const school = await this.schoolsService.findOne(createDto.schoolId);
    const cls = this.classRepo.create({
      name: createDto.name,
      year: createDto.year,
      school,
    });
    return this.classRepo.save(cls);
  }

  findAll(): Promise<Class[]> {
    return this.classRepo.find({ relations: ['school'] });
  }

  async findOne(id: number): Promise<Class> {
    const cls = await this.classRepo.findOne({ where: { id }, relations: ['school'] });
    if (!cls) {
      throw new NotFoundException(`Class with id ${id} not found`);
    }
    return cls;
  }

  async update(id: number, updateDto: UpdateClassDto): Promise<Class> {
    if (updateDto.schoolId) {
      const school = await this.schoolsService.findOne(updateDto.schoolId);
      (updateDto as any).school = school;
    }
    await this.classRepo.update(id, updateDto as any);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.classRepo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Class with id ${id} not found`);
    }
  }
}