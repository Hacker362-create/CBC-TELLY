import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { TeachersService } from './teachers.service';
import { Teacher } from './entities/teacher.entity';
import { SchoolsService } from '../schools/schools.service';
import { ClassesService } from '../classes/classes.service';

describe('TeachersService', () => {
  let service: TeachersService;

  const createMockTeacher = (overrides = {}) => ({
    id: 1,
    firstName: 'Jane',
    lastName: 'Smith',
    email: 'jane.smith@school.com',
    school: { id: 1, name: 'Test School' },
    classes: [{ id: 1, name: 'Grade 4A' }],
    workloadHours: 20,
    maxWorkloadHours: 30,
    workloadNotes: null,
    lastWorkloadUpdatedAt: null,
    performanceRating: 4.5,
    performanceNotes: 'Excellent teacher',
    lastReviewDate: '2026-01-15',
    lastReviewTerm: 1,
    lastReviewYear: 2026,
    ...overrides,
  });

  let mockTeacher = createMockTeacher();

  const mockRepo = {
    create: jest.fn().mockImplementation((dto) => ({ ...createMockTeacher(), ...dto })),
    save: jest.fn().mockImplementation((entity) => Promise.resolve(entity || mockTeacher)),
    find: jest.fn().mockResolvedValue([mockTeacher]),
    findOne: jest.fn().mockResolvedValue(mockTeacher),
    delete: jest.fn().mockResolvedValue({ affected: 1 }),
  };

  const mockSchoolsService = {
    findOne: jest.fn().mockResolvedValue({ id: 1, name: 'Test School' }),
  };

  const mockClassesService = {
    findOne: jest.fn().mockResolvedValue({ id: 1, name: 'Grade 4A' }),
    findByIds: jest.fn().mockResolvedValue([{ id: 1, name: 'Grade 4A' }]),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TeachersService,
        { provide: getRepositoryToken(Teacher), useValue: mockRepo },
        { provide: SchoolsService, useValue: mockSchoolsService },
        { provide: ClassesService, useValue: mockClassesService },
      ],
    }).compile();

    service = module.get<TeachersService>(TeachersService);
    mockTeacher = createMockTeacher();
    jest.clearAllMocks();
    mockRepo.findOne.mockResolvedValue(mockTeacher);
    mockRepo.find.mockResolvedValue([mockTeacher]);
    mockRepo.save.mockImplementation((entity) => Promise.resolve(entity || mockTeacher));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a teacher', async () => {
      const result = await service.create({
        firstName: 'Jane',
        lastName: 'Smith',
        email: 'jane@school.com',
        schoolId: 1,
      });
      expect(result.firstName).toBe('Jane');
      expect(result.lastName).toBe('Smith');
      expect(result.email).toBe('jane@school.com');
      expect(mockSchoolsService.findOne).toHaveBeenCalledWith(1);
    });
  });

  describe('findAll', () => {
    it('should return all teachers', async () => {
      const result = await service.findAll();
      expect(result).toHaveLength(1);
    });
  });

  describe('findOne', () => {
    it('should return a teacher by id', async () => {
      const result = await service.findOne(1);
      expect(result).toEqual(mockTeacher);
    });

    it('should throw NotFoundException', async () => {
      mockRepo.findOne.mockResolvedValue(null);
      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update a teacher', async () => {
      const result = await service.update(1, { firstName: 'Janet' });
      expect(result).toEqual(mockTeacher);
      expect(mockRepo.save).toHaveBeenCalled();
    });
  });

  describe('remove', () => {
    it('should delete a teacher', async () => {
      await service.remove(1);
      expect(mockRepo.delete).toHaveBeenCalledWith(1);
    });
  });

  describe('findAllWorkload', () => {
    it('should return workload summaries with status', async () => {
      mockRepo.find.mockResolvedValue([mockTeacher]);
      const result = await service.findAllWorkload();
      expect(result).toHaveLength(1);
      expect(result[0].status).toBeDefined();
      expect(result[0].utilization).toBeCloseTo(0.67, 1);
    });

    it('should mark overloaded teachers', async () => {
      mockRepo.find.mockResolvedValue([{ ...mockTeacher, workloadHours: 35, maxWorkloadHours: 30 }]);
      const result = await service.findAllWorkload();
      expect(result[0].status).toBe('overloaded');
    });

    it('should mark available teachers', async () => {
      mockRepo.find.mockResolvedValue([{ ...mockTeacher, workloadHours: 10, maxWorkloadHours: 30 }]);
      const result = await service.findAllWorkload();
      expect(result[0].status).toBe('available');
    });
  });

  describe('findAllPerformance', () => {
    it('should return performance summaries', async () => {
      mockRepo.find.mockResolvedValue([mockTeacher]);
      const result = await service.findAllPerformance();
      expect(result).toHaveLength(1);
      expect(result[0].performanceRating).toBe(4.5);
      expect(result[0].lastReviewYear).toBe(2026);
    });
  });
});
