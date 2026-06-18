import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { UsersService } from './users.service';
import { User, UserRole } from './entities/user.entity';
import * as bcrypt from 'bcrypt';

describe('UsersService', () => {
  let service: UsersService;

  const mockUser = {
    id: 1,
    email: 'test@example.com',
    password: 'hashedPassword123',
    firstName: 'Test',
    lastName: 'User',
    role: UserRole.TEACHER,
    schoolId: '1',
    isActive: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const mockRepo = {
    create: jest.fn().mockImplementation((dto) => ({ ...dto })),
    save: jest.fn().mockResolvedValue(mockUser),
    find: jest.fn().mockResolvedValue([mockUser]),
    findOne: jest.fn().mockResolvedValue(mockUser),
    update: jest.fn().mockResolvedValue({ affected: 1 }),
    delete: jest.fn().mockResolvedValue({ affected: 1 }),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        UsersService,
        { provide: getRepositoryToken(User), useValue: mockRepo },
      ],
    }).compile();

    service = module.get<UsersService>(UsersService);
    jest.clearAllMocks();
    mockRepo.findOne.mockResolvedValue(mockUser);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('create', () => {
    it('should create a user with hashed password', async () => {
      mockRepo.findOne.mockResolvedValue(null);
      const bcryptHash = jest.spyOn(bcrypt, 'hash').mockResolvedValue('hashed' as never);

      const result = await service.create({
        email: 'new@example.com',
        password: 'password123',
        firstName: 'New',
        lastName: 'User',
      });

      expect(bcryptHash).toHaveBeenCalledWith('password123', 10);
      expect(mockRepo.create).toHaveBeenCalled();
      expect(mockRepo.save).toHaveBeenCalled();
      expect(result).toEqual(mockUser);
    });

    it('should throw ConflictException if email exists', async () => {
      mockRepo.findOne.mockResolvedValue(mockUser);

      await expect(
        service.create({
          email: 'test@example.com',
          password: 'password123',
          firstName: 'Test',
          lastName: 'User',
        }),
      ).rejects.toThrow(ConflictException);
    });
  });

  describe('findAll', () => {
    it('should return all users', async () => {
      const result = await service.findAll();
      expect(result).toEqual([mockUser]);
      expect(mockRepo.find).toHaveBeenCalled();
    });
  });

  describe('findById', () => {
    it('should return a user by id', async () => {
      const result = await service.findById(1);
      expect(result).toEqual(mockUser);
      expect(mockRepo.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
    });

    it('should throw NotFoundException if not found', async () => {
      mockRepo.findOne.mockResolvedValue(null);
      await expect(service.findById(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('findByEmail', () => {
    it('should return user by email', async () => {
      const result = await service.findByEmail('test@example.com');
      expect(result).toEqual(mockUser);
    });
  });

  describe('update', () => {
    it('should update a user', async () => {
      const result = await service.update(1, { firstName: 'Updated' });
      expect(result).toEqual(mockUser);
      expect(mockRepo.update).toHaveBeenCalledWith(1, { firstName: 'Updated' });
    });
  });

  describe('remove', () => {
    it('should delete a user', async () => {
      await service.remove(1);
      expect(mockRepo.delete).toHaveBeenCalledWith(1);
    });

    it('should throw if user not found', async () => {
      mockRepo.delete.mockResolvedValue({ affected: 0 });
      await expect(service.remove(999)).rejects.toThrow(NotFoundException);
    });
  });

  describe('findByEmailWithPassword', () => {
    it('should find user with password field selected', async () => {
      const userWithPassword = { ...mockUser, password: 'hashed' };
      mockRepo.findOne.mockResolvedValue(userWithPassword);

      const result = await service.findByEmailWithPassword('test@example.com');
      expect(result).toEqual(userWithPassword);
      expect(mockRepo.findOne).toHaveBeenCalledWith({
        where: { email: 'test@example.com' },
        select: ['id', 'email', 'password', 'firstName', 'lastName', 'role', 'schoolId', 'isActive'],
      });
    });
  });

  describe('seedAdmin', () => {
    it('should not create admin if already exists', async () => {
      mockRepo.findOne.mockResolvedValue(mockUser);
      await service.seedAdmin();
      expect(mockRepo.save).not.toHaveBeenCalled();
    });

    it('should create default admin', async () => {
      mockRepo.findOne.mockResolvedValue(null);
      const bcryptHash = jest.spyOn(bcrypt, 'hash').mockResolvedValue('hashed' as never);

      await service.seedAdmin();
      expect(bcryptHash).toHaveBeenCalledWith('admin123', 10);
      expect(mockRepo.save).toHaveBeenCalled();
    });
  });
});
