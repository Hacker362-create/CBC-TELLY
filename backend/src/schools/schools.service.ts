import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { School } from './entities/school.entity';
import { CreateSchoolDto } from './dto/create-school.dto';
import { UpdateSchoolDto } from './dto/update-school.dto';

@Injectable()
export class SchoolsService {
  constructor(
    @InjectRepository(School)
    private readonly schoolRepo: Repository<School>,
  ) {}

  create(createDto: CreateSchoolDto): Promise<School> {
    const school = this.schoolRepo.create(createDto);
    return this.schoolRepo.save(school);
  }

  findAll(): Promise<School[]> {
    return this.schoolRepo.find({ relations: ['classes'] });
  }

  async findOne(id: number): Promise<School> {
    const school = await this.schoolRepo.findOne({ where: { id }, relations: ['classes'] });
    if (!school) {
      throw new NotFoundException(`School with id ${id} not found`);
    }
    return school;
  }

  async update(id: number, updateDto: UpdateSchoolDto): Promise<School> {
    await this.schoolRepo.update(id, updateDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.schoolRepo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`School with id ${id} not found`);
    }
  }
}