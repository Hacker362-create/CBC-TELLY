import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User, UserRole } from './entities/user.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly userRepo: Repository<User>,
  ) {}

  async create(createDto: CreateUserDto): Promise<User> {
    const existing = await this.userRepo.findOne({ where: { email: createDto.email } });
    if (existing) {
      throw new ConflictException('Email already registered');
    }
    const hashedPassword = await bcrypt.hash(createDto.password, 10);
    const user = this.userRepo.create({ ...createDto, password: hashedPassword });
    return this.userRepo.save(user);
  }

  findAll(): Promise<User[]> {
    return this.userRepo.find();
  }

  async findById(id: number): Promise<User> {
    const user = await this.userRepo.findOne({ where: { id } });
    if (!user) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepo.findOne({ where: { email } });
  }

  async findByEmailWithPassword(email: string): Promise<User | null> {
    return this.userRepo.findOne({ where: { email }, select: ['id', 'email', 'password', 'firstName', 'lastName', 'role', 'schoolId', 'isActive'] });
  }

  async update(id: number, updateDto: UpdateUserDto): Promise<User> {
    await this.userRepo.update(id, updateDto);
    return this.findById(id);
  }

  async remove(id: number): Promise<void> {
    const result = await this.userRepo.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`User with id ${id} not found`);
    }
  }

  async seedAdmin(): Promise<void> {
    const existing = await this.userRepo.findOne({ where: { email: 'admin@telly.com' } });
    if (existing) return;
    const hashedPassword = await bcrypt.hash('admin123', 10);
    await this.userRepo.save({
      email: 'admin@telly.com',
      password: hashedPassword,
      firstName: 'Super',
      lastName: 'Admin',
      role: UserRole.ADMIN,
      isActive: true,
    });
  }
}
