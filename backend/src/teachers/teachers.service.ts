import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Teacher } from './entities/teacher.entity';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';
import { UpdateTeacherWorkloadDto } from './dto/update-teacher-workload.dto';
import { UpdateTeacherPerformanceDto } from './dto/update-teacher-performance.dto';
import { SchoolsService } from '../schools/schools.service';
import { ClassesService } from '../classes/classes.service';

export interface TeacherWorkloadSummary {
  id: number;
  name: string;
  email: string;
  assignedClasses: number;
  workloadHours: number;
  maxWorkloadHours: number | null;
  utilization: number | null;
  status: 'available' | 'near-capacity' | 'overloaded' | 'not-configured';
  notes?: string;
  lastWorkloadUpdatedAt?: Date;
}

export interface TeacherPerformanceSummary {
  id: number;
  name: string;
  email: string;
  performanceRating: number | null;
  lastReviewDate?: string;
  lastReviewTerm?: number;
  lastReviewYear?: number;
  notes?: string;
}

@Injectable()
export class TeachersService {
  constructor(
    @InjectRepository(Teacher)
    private readonly teacherRepo: Repository<Teacher>,
    private readonly schoolsService: SchoolsService,
    private readonly classesService: ClassesService,
  ) {}

  async create(createDto: CreateTeacherDto): Promise<Teacher> {
    const school = await this.schoolsService.findOne(createDto.schoolId);
    const teacher = this.teacherRepo.create({
      firstName: createDto.firstName,
      lastName: createDto.lastName,
      email: createDto.email,
      school,
      workloadHours: createDto.workloadHours,
      maxWorkloadHours: createDto.maxWorkloadHours,
      workloadNotes: createDto.workloadNotes,
      performanceRating: createDto.performanceRating,
      performanceNotes: createDto.performanceNotes,
      lastReviewDate: createDto.lastReviewDate,
      lastReviewTerm: createDto.lastReviewTerm,
      lastReviewYear: createDto.lastReviewYear,
    });
    if (createDto.classIds && createDto.classIds.length > 0) {
      const classes = await this.classesService.findAll();
      teacher.classes = classes.filter((c) => createDto.classIds!.includes(c.id));
    }
    return this.teacherRepo.save(teacher);
  }

  findAll(): Promise<Teacher[]> {
    return this.teacherRepo.find({ relations: ['school', 'classes'] });
  }

  async findOne(id: number): Promise<Teacher> {
    const teacher = await this.teacherRepo.findOne({
      where: { id },
      relations: ['school', 'classes'],
    });
    if (!teacher) {
      throw new NotFoundException(`Teacher with id ${id} not found`);
    }
    return teacher;
  }

  async update(id: number, updateDto: UpdateTeacherDto): Promise<Teacher> {
    const teacher = await this.findOne(id);
    if (updateDto.schoolId) {
      teacher.school = await this.schoolsService.findOne(updateDto.schoolId);
    }
    if (updateDto.classIds) {
      const classes = await this.classesService.findAll();
      teacher.classes = classes.filter((c) => updateDto.classIds!.includes(c.id));
    }
    Object.assign(teacher, updateDto);
    await this.teacherRepo.save(teacher);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.teacherRepo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Teacher with id ${id} not found`);
    }
  }

  async findAllWorkload(): Promise<TeacherWorkloadSummary[]> {
    const teachers = await this.teacherRepo.find({ relations: ['classes'] });
    return teachers.map((teacher) => this.buildWorkloadSummary(teacher));
  }

  async findWorkload(id: number): Promise<TeacherWorkloadSummary> {
    return this.buildWorkloadSummary(await this.findOne(id));
  }

  async updateWorkload(id: number, dto: UpdateTeacherWorkloadDto): Promise<TeacherWorkloadSummary> {
    const teacher = await this.findOne(id);

    if (dto.classIds) {
      const classes = await this.classesService.findAll();
      teacher.classes = classes.filter((c) => dto.classIds!.includes(c.id));
    }

    if (dto.workloadHours !== undefined) {
      teacher.workloadHours = dto.workloadHours;
    }

    if (dto.maxWorkloadHours !== undefined) {
      teacher.maxWorkloadHours = dto.maxWorkloadHours;
    }

    if (dto.workloadNotes !== undefined) {
      teacher.workloadNotes = dto.workloadNotes;
    }

    teacher.lastWorkloadUpdatedAt = new Date();
    await this.teacherRepo.save(teacher);
    return this.buildWorkloadSummary(teacher);
  }

  async findAllPerformance(): Promise<TeacherPerformanceSummary[]> {
    const teachers = await this.teacherRepo.find();
    return teachers.map((teacher) => this.buildPerformanceSummary(teacher));
  }

  async findPerformance(id: number): Promise<TeacherPerformanceSummary> {
    return this.buildPerformanceSummary(await this.findOne(id));
  }

  async updatePerformance(id: number, dto: UpdateTeacherPerformanceDto): Promise<TeacherPerformanceSummary> {
    const teacher = await this.findOne(id);

    if (dto.performanceRating !== undefined) {
      teacher.performanceRating = dto.performanceRating;
    }

    if (dto.performanceNotes !== undefined) {
      teacher.performanceNotes = dto.performanceNotes;
    }

    if (dto.lastReviewDate !== undefined) {
      teacher.lastReviewDate = dto.lastReviewDate;
    }

    if (dto.lastReviewTerm !== undefined) {
      teacher.lastReviewTerm = dto.lastReviewTerm;
    }

    if (dto.lastReviewYear !== undefined) {
      teacher.lastReviewYear = dto.lastReviewYear;
    }

    await this.teacherRepo.save(teacher);
    return this.buildPerformanceSummary(teacher);
  }

  private buildWorkloadSummary(teacher: Teacher): TeacherWorkloadSummary {
    const workloadHours = Number(teacher.workloadHours ?? teacher.classes.length * 2);
    const maxWorkloadHours = teacher.maxWorkloadHours === undefined ? null : Number(teacher.maxWorkloadHours);
    const utilization = maxWorkloadHours && maxWorkloadHours > 0 ? workloadHours / maxWorkloadHours : null;
    let status: TeacherWorkloadSummary['status'] = 'not-configured';

    if (maxWorkloadHours && maxWorkloadHours > 0) {
      status = utilization && utilization > 1 ? 'overloaded' : utilization && utilization >= 0.8 ? 'near-capacity' : 'available';
    }

    return {
      id: teacher.id,
      name: `${teacher.firstName} ${teacher.lastName}`,
      email: teacher.email,
      assignedClasses: teacher.classes.length,
      workloadHours,
      maxWorkloadHours,
      utilization,
      status,
      notes: teacher.workloadNotes,
      lastWorkloadUpdatedAt: teacher.lastWorkloadUpdatedAt,
    };
  }

  private buildPerformanceSummary(teacher: Teacher): TeacherPerformanceSummary {
    return {
      id: teacher.id,
      name: `${teacher.firstName} ${teacher.lastName}`,
      email: teacher.email,
      performanceRating: teacher.performanceRating === undefined ? null : Number(teacher.performanceRating),
      lastReviewDate: teacher.lastReviewDate,
      lastReviewTerm: teacher.lastReviewTerm,
      lastReviewYear: teacher.lastReviewYear,
      notes: teacher.performanceNotes,
    };
  }
}
