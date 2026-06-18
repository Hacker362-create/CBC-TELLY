import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike, In } from 'typeorm';
import {
  AdmissionStatus,
  BulkOperationStatus,
  BulkOperationType,
  Student,
} from './entities/student.entity';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import {
  BulkPromoteStudentDto,
  BulkStudentOperationDto,
  BulkTransferStudentDto,
  StudentFilterDto,
} from './dto/student-filter.dto';
import { ClassesService } from '../classes/classes.service';

@Injectable()
export class StudentsService {
  constructor(
    @InjectRepository(Student)
    private readonly studentRepo: Repository<Student>,
    private readonly classesService: ClassesService,
  ) {}

  async create(createDto: CreateStudentDto): Promise<Student> {
    const cls = await this.classesService.findOne(createDto.classId);
    const student = this.studentRepo.create({
      firstName: createDto.firstName,
      lastName: createDto.lastName,
      dateOfBirth: createDto.dateOfBirth,
      guardianContact: createDto.guardianContact,
      admissionNumber: createDto.admissionNumber,
      admissionStatus: createDto.admissionStatus ?? AdmissionStatus.ACTIVE,
      transferNotes: createDto.transferNotes,
      promotionNotes: createDto.promotionNotes,
      class: cls,
    });
    return this.studentRepo.save(student);
  }

  async findAll(): Promise<Student[]> {
    return this.studentRepo.find({ relations: ['class'] });
  }

  async findWithFilters(filterDto: StudentFilterDto): Promise<{
    data: Student[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const { page = 1, limit = 20, search, classId, sortBy, sortOrder, status, admissionStatus } = filterDto;
    const skip = (page - 1) * limit;

    const where: any = {};

    if (search) {
      where.firstName = ILike(`%${search}%`);
    }

    if (classId) {
      where.class = { id: classId };
    }

    if (admissionStatus) {
      where.admissionStatus = admissionStatus;
    } else if (status) {
      where.admissionStatus = status as AdmissionStatus;
    }

    const order: any = {};
    if (sortBy) {
      order[sortBy] = sortOrder || 'ASC';
    } else {
      order.id = 'ASC';
    }

    const [data, total] = await this.studentRepo.findAndCount({
      where,
      relations: ['class'],
      skip,
      take: limit,
      order,
    });

    return {
      data,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  async findOne(id: number): Promise<Student> {
    const student = await this.studentRepo.findOne({
      where: { id },
      relations: ['class'],
    });
    if (!student) {
      throw new NotFoundException(`Student with id ${id} not found`);
    }
    return student;
  }

  async update(id: number, updateDto: UpdateStudentDto): Promise<Student> {
    const student = await this.findOne(id);
    if (updateDto.classId) {
      student.class = await this.classesService.findOne(updateDto.classId);
    }
    Object.assign(student, updateDto);
    await this.studentRepo.save(student);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.studentRepo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Student with id ${id} not found`);
    }
  }

  async bulkCreate(students: CreateStudentDto[]): Promise<Student[]> {
    const created: Student[] = [];
    for (const dto of students) {
      const student = await this.create(dto);
      created.push(student);
    }
    return created;
  }

  async bulkPromote(promotionDto: BulkPromoteStudentDto): Promise<Student[]> {
    const { studentIds, newClassId, reason } = promotionDto;
    this.ensureBulkOperationHasStudents(studentIds);

    const newClass = await this.classesService.findOne(newClassId);
    const students = await this.findBulkStudents(studentIds);

    for (const student of students) {
      student.class = newClass;
      student.admissionStatus = AdmissionStatus.ACTIVE;
      student.promotionNotes = reason;
      this.applyBulkOperation(student, BulkOperationType.PROMOTE, reason);
    }

    return this.studentRepo.save(students);
  }

  async bulkTransfer(transferDto: BulkTransferStudentDto): Promise<Student[]> {
    const { studentIds, newSchoolId, reason } = transferDto;
    this.ensureBulkOperationHasStudents(studentIds);

    const students = await this.findBulkStudents(studentIds);
    const notes = reason ?? `Transfer to school ${newSchoolId}`;

    for (const student of students) {
      student.admissionStatus = AdmissionStatus.TRANSFERRED;
      student.transferNotes = notes;
      this.applyBulkOperation(student, BulkOperationType.TRANSFER, notes);
    }

    return this.studentRepo.save(students);
  }

  async bulkArchive(operationDto: BulkStudentOperationDto): Promise<Student[]> {
    const { studentIds, reason } = operationDto;
    this.ensureBulkOperationHasStudents(studentIds);

    const students = await this.findBulkStudents(studentIds);

    for (const student of students) {
      student.admissionStatus = AdmissionStatus.ARCHIVED;
      this.applyBulkOperation(student, BulkOperationType.ARCHIVE, reason);
    }

    return this.studentRepo.save(students);
  }

  async bulkReactivate(operationDto: BulkStudentOperationDto): Promise<Student[]> {
    const { studentIds, reason } = operationDto;
    this.ensureBulkOperationHasStudents(studentIds);

    const students = await this.findBulkStudents(studentIds);

    for (const student of students) {
      student.admissionStatus = AdmissionStatus.ACTIVE;
      this.applyBulkOperation(student, BulkOperationType.REACTIVATE, reason);
    }

    return this.studentRepo.save(students);
  }

  async bulkGraduate(operationDto: BulkStudentOperationDto): Promise<Student[]> {
    const { studentIds, reason } = operationDto;
    this.ensureBulkOperationHasStudents(studentIds);

    const students = await this.findBulkStudents(studentIds);

    for (const student of students) {
      student.admissionStatus = AdmissionStatus.GRADUATED;
      this.applyBulkOperation(student, BulkOperationType.GRADUATE, reason);
    }

    return this.studentRepo.save(students);
  }

  async exportToCsv(filterDto: StudentFilterDto): Promise<string> {
    const result = await this.findWithFilters({ ...filterDto, page: 1, limit: 10000 });

    const headers = ['ID', 'First Name', 'Last Name', 'Date of Birth', 'Class', 'Guardian Contact', 'Status'];
    const rows = result.data.map(s => [
      s.id,
      s.firstName,
      s.lastName,
      s.dateOfBirth || '',
      s.class?.name || '',
      s.guardianContact || '',
      s.admissionStatus || AdmissionStatus.ACTIVE
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
    ].join('\n');

    return csvContent;
  }

  private async findBulkStudents(studentIds: number[]): Promise<Student[]> {
    const students = await this.studentRepo.find({
      where: { id: In(studentIds) },
      relations: ['class'],
    });

    if (students.length === 0) {
      throw new NotFoundException('No students found for bulk operation');
    }

    return students;
  }

  private applyBulkOperation(
    student: Student,
    operation: BulkOperationType,
    reason?: string,
    status: BulkOperationStatus = BulkOperationStatus.COMPLETED,
  ): void {
    student.lastBulkOperation = operation;
    student.lastBulkOperationStatus = status;
    student.lastBulkOperationBatchId = this.createBatchId();
    student.lastBulkOperationAt = new Date();
    student.lastBulkOperationNotes = reason;
  }

  private ensureBulkOperationHasStudents(studentIds: number[]): void {
    if (!studentIds.length) {
      throw new NotFoundException('At least one student is required');
    }
  }

  private createBatchId(): string {
    return `BULK-${Date.now()}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  }
}
