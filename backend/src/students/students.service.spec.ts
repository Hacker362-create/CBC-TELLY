import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { StudentsService } from './students.service';
import { Student, AdmissionStatus, BulkOperationType, BulkOperationStatus } from './entities/student.entity';
import { ClassesService } from '../classes/classes.service';

describe('StudentsService', () => {
  let service: StudentsService;

  const createMockStudent = (overrides = {}) => ({
    id: 1,
    firstName: 'John',
    lastName: 'Doe',
    admissionNumber: 'ADM-001',
    admissionStatus: AdmissionStatus.ACTIVE,
    dateOfBirth: '2010-01-01',
    guardianContact: '0712000000',
    class: { id: 1, name: 'Grade 4A' },
    lastBulkOperation: null,
    lastBulkOperationStatus: null,
    lastBulkOperationBatchId: null,
    lastBulkOperationAt: null,
    lastBulkOperationNotes: null,
    createdAt: new Date(),
    updatedAt: new Date(),
    ...overrides,
  });

  let mockStudent = createMockStudent();

  const mockRepo = {
    create: jest.fn().mockImplementation((dto) => ({ ...createMockStudent(), ...dto })),
    save: jest.fn().mockImplementation((entity) => Promise.resolve(entity || mockStudent)),
    find: jest.fn().mockResolvedValue([mockStudent]),
    findOne: jest.fn().mockResolvedValue(mockStudent),
    findAndCount: jest.fn().mockResolvedValue([[mockStudent], 1]),
    delete: jest.fn().mockResolvedValue({ affected: 1 }),
  };

  const mockClassesService = {
    findOne: jest.fn().mockResolvedValue({ id: 1, name: 'Grade 4A' }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        StudentsService,
        { provide: getRepositoryToken(Student), useValue: mockRepo },
        { provide: ClassesService, useValue: mockClassesService },
      ],
    }).compile();

    service = module.get<StudentsService>(StudentsService);
    mockStudent = createMockStudent();
    jest.clearAllMocks();
    mockRepo.findOne.mockResolvedValue(mockStudent);
    mockRepo.find.mockResolvedValue([mockStudent]);
    mockRepo.findAndCount.mockResolvedValue([[mockStudent], 1]);
    mockRepo.save.mockImplementation((entity) => Promise.resolve(entity || mockStudent));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a student', async () => {
      const result = await service.create({
        firstName: 'John',
        lastName: 'Doe',
        dateOfBirth: '2010-01-01',
        guardianContact: '0712000000',
        admissionNumber: 'ADM-001',
        classId: 1,
      });
      expect(result.firstName).toBe('John');
      expect(result.lastName).toBe('Doe');
      expect(mockClassesService.findOne).toHaveBeenCalledWith(1);
    });
  });

  describe('findAll', () => {
    it('should return all students', async () => {
      const result = await service.findAll();
      expect(result).toHaveLength(1);
      expect(mockRepo.find).toHaveBeenCalledWith({ relations: ['class'] });
    });
  });

  describe('findOne', () => {
    it('should return a student by id', async () => {
      const result = await service.findOne(1);
      expect(result).toEqual(mockStudent);
    });

    it('should throw NotFoundException', async () => {
      mockRepo.findOne.mockResolvedValue(null);
      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update a student', async () => {
      const result = await service.update(1, { firstName: 'Jane' });
      expect(result).toEqual(mockStudent);
      expect(mockRepo.save).toHaveBeenCalled();
    });
  });

  describe('remove', () => {
    it('should delete a student', async () => {
      await service.remove(1);
      expect(mockRepo.delete).toHaveBeenCalledWith(1);
    });
  });

  describe('bulkPromote', () => {
    it('should promote students to a new class', async () => {
      mockRepo.find.mockResolvedValue([mockStudent]);
      mockRepo.save.mockResolvedValue([{ ...mockStudent, class: { id: 2, name: 'Grade 5A' } }]);

      const result = await service.bulkPromote({
        studentIds: [1],
        newClassId: 2,
        reason: 'End of year promotion',
      });

      expect(mockRepo.save).toHaveBeenCalled();
      expect(mockClassesService.findOne).toHaveBeenCalledWith(2);
    });

    it('should throw for empty student list', async () => {
      await expect(service.bulkPromote({ studentIds: [], newClassId: 2 })).rejects.toThrow(NotFoundException);
    });
  });

  describe('bulkTransfer', () => {
    it('should transfer students', async () => {
      mockRepo.find.mockResolvedValue([mockStudent]);
      mockRepo.save.mockResolvedValue([{ ...mockStudent, admissionStatus: AdmissionStatus.TRANSFERRED }]);

      const result = await service.bulkTransfer({ studentIds: [1], newSchoolId: 2 });
      expect(result[0].admissionStatus).toBe(AdmissionStatus.TRANSFERRED);
    });
  });

  describe('bulkArchive', () => {
    it('should archive students', async () => {
      mockRepo.find.mockResolvedValue([mockStudent]);
      mockRepo.save.mockResolvedValue([{ ...mockStudent, admissionStatus: AdmissionStatus.ARCHIVED }]);

      const result = await service.bulkArchive({ studentIds: [1] });
      expect(result[0].admissionStatus).toBe(AdmissionStatus.ARCHIVED);
    });
  });

  describe('bulkGraduate', () => {
    it('should graduate students', async () => {
      mockRepo.find.mockResolvedValue([mockStudent]);
      mockRepo.save.mockResolvedValue([{ ...mockStudent, admissionStatus: AdmissionStatus.GRADUATED }]);

      const result = await service.bulkGraduate({ studentIds: [1] });
      expect(result[0].admissionStatus).toBe(AdmissionStatus.GRADUATED);
    });
  });

  describe('exportToCsv', () => {
    it('should generate CSV content', async () => {
      const csv = await service.exportToCsv({});
      expect(csv).toContain('ID,First Name,Last Name');
      expect(csv).toContain('John');
      expect(csv).toContain('Doe');
    });
  });
});
