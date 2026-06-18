import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { NotFoundException } from '@nestjs/common';
import { SchoolsService } from './schools.service';
import { School } from './entities/school.entity';

describe('SchoolsService', () => {
  let service: SchoolsService;

  const mockSchool = {
    id: 1,
    name: 'Test School',
    address: '123 Test St',
    contactInfo: 'test@school.com',
  };

  const mockRepo = {
    create: jest.fn().mockImplementation((dto) => dto),
    save: jest.fn().mockResolvedValue(mockSchool),
    find: jest.fn().mockResolvedValue([mockSchool]),
    findOne: jest.fn().mockResolvedValue(mockSchool),
    update: jest.fn().mockResolvedValue({ affected: 1 }),
    delete: jest.fn().mockResolvedValue({ affected: 1 }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SchoolsService,
        { provide: getRepositoryToken(School), useValue: mockRepo },
      ],
    }).compile();

    service = module.get<SchoolsService>(SchoolsService);
    jest.clearAllMocks();
    mockRepo.findOne.mockResolvedValue(mockSchool);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a school', async () => {
      const result = await service.create({
        name: 'New School',
        address: '456 Oak Ave',
        contactInfo: 'info@newschool.com',
      });

      expect(mockRepo.create).toHaveBeenCalled();
      expect(mockRepo.save).toHaveBeenCalled();
      expect(result).toEqual(mockSchool);
    });
  });

  describe('findAll', () => {
    it('should return all schools with class relations', async () => {
      const result = await service.findAll();
      expect(result).toEqual([mockSchool]);
      expect(mockRepo.find).toHaveBeenCalledWith({ relations: ['classes'] });
    });
  });

  describe('findOne', () => {
    it('should return a school by id', async () => {
      const result = await service.findOne(1);
      expect(result).toEqual(mockSchool);
      expect(mockRepo.findOne).toHaveBeenCalledWith({
        where: { id: 1 },
        relations: ['classes'],
      });
    });

    it('should throw NotFoundException if not found', async () => {
      mockRepo.findOne.mockResolvedValue(null);
      await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('update', () => {
    it('should update a school', async () => {
      const result = await service.update(1, { name: 'Updated School' });
      expect(mockRepo.update).toHaveBeenCalledWith(1, { name: 'Updated School' });
      expect(result).toEqual(mockSchool);
    });
  });

  describe('remove', () => {
    it('should delete a school', async () => {
      await service.remove(1);
      expect(mockRepo.delete).toHaveBeenCalledWith(1);
    });

    it('should throw NotFoundException if not found', async () => {
      mockRepo.delete.mockResolvedValue({ affected: 0 });
      await expect(service.remove(999)).rejects.toThrow(NotFoundException);
    });
  });
});
