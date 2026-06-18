import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { TeachersService } from './teachers.service';
import { CreateTeacherDto } from './dto/create-teacher.dto';
import { UpdateTeacherDto } from './dto/update-teacher.dto';
import { UpdateTeacherWorkloadDto } from './dto/update-teacher-workload.dto';
import { UpdateTeacherPerformanceDto } from './dto/update-teacher-performance.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { RolesGuard } from '../common/guards/roles.guard';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('teachers')
export class TeachersController {
  constructor(private readonly teachersService: TeachersService) {}

  @Post()
  @Roles('admin')
  create(@Body() createDto: CreateTeacherDto) {
    return this.teachersService.create(createDto);
  }

  @Get()
  @Roles('admin', 'teacher')
  findAll() {
    return this.teachersService.findAll();
  }

  @Get('workload')
  @Roles('admin', 'principal')
  findAllWorkload() {
    return this.teachersService.findAllWorkload();
  }

  @Get('workload/:id')
  @Roles('admin', 'principal')
  findWorkload(@Param('id') id: string) {
    return this.teachersService.findWorkload(+id);
  }

  @Patch('workload/:id')
  @Roles('admin', 'principal')
  updateWorkload(@Param('id') id: string, @Body() dto: UpdateTeacherWorkloadDto) {
    return this.teachersService.updateWorkload(+id, dto);
  }

  @Get('performance')
  @Roles('admin', 'principal')
  findAllPerformance() {
    return this.teachersService.findAllPerformance();
  }

  @Get('performance/:id')
  @Roles('admin', 'principal')
  findPerformance(@Param('id') id: string) {
    return this.teachersService.findPerformance(+id);
  }

  @Patch('performance/:id')
  @Roles('admin', 'principal')
  updatePerformance(@Param('id') id: string, @Body() dto: UpdateTeacherPerformanceDto) {
    return this.teachersService.updatePerformance(+id, dto);
  }

  @Get(':id')
  @Roles('admin', 'teacher')
  findOne(@Param('id') id: string) {
    return this.teachersService.findOne(+id);
  }

  @Patch(':id')
  @Roles('admin')
  update(@Param('id') id: string, @Body() updateDto: UpdateTeacherDto) {
    return this.teachersService.update(+id, updateDto);
  }

  @Delete(':id')
  @Roles('admin')
  remove(@Param('id') id: string) {
    return this.teachersService.remove(+id);
  }
}
