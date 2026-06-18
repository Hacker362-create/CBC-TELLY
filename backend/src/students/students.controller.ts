import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Patch,
  Delete,
  UseGuards,
  Query,
} from '@nestjs/common';
import { StudentsService } from './students.service';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import {
  BulkPromoteStudentDto,
  BulkStudentOperationDto,
  BulkTransferStudentDto,
  StudentFilterDto,
} from './dto/student-filter.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Post()
  @Roles('admin', 'school_admin', 'principal')
  create(@Body() createDto: CreateStudentDto) {
    return this.studentsService.create(createDto);
  }

  @Post('bulk')
  @Roles('admin', 'school_admin', 'principal')
  bulkCreate(@Body() students: CreateStudentDto[]) {
    return this.studentsService.bulkCreate(students);
  }

  @Get()
  @Roles('admin', 'teacher', 'school_admin', 'principal')
  findAll(@Query() filterDto: StudentFilterDto) {
    return this.studentsService.findWithFilters(filterDto);
  }

  @Get('export/csv')
  @Roles('admin', 'school_admin', 'principal')
  exportCsv(@Query() filterDto: StudentFilterDto) {
    return this.studentsService.exportToCsv(filterDto);
  }

  @Get(':id')
  @Roles('admin', 'teacher', 'school_admin', 'principal')
  findOne(@Param('id') id: string) {
    return this.studentsService.findOne(+id);
  }

  @Patch(':id')
  @Roles('admin', 'school_admin', 'principal')
  update(@Param('id') id: string, @Body() updateDto: UpdateStudentDto) {
    return this.studentsService.update(+id, updateDto);
  }

  @Delete(':id')
  @Roles('admin', 'principal')
  remove(@Param('id') id: string) {
    return this.studentsService.remove(+id);
  }

  @Post('bulk/promote')
  @Roles('admin', 'principal')
  bulkPromote(@Body() promotionDto: BulkPromoteStudentDto) {
    return this.studentsService.bulkPromote(promotionDto);
  }

  @Post('bulk/transfer')
  @Roles('admin', 'principal')
  bulkTransfer(@Body() transferDto: BulkTransferStudentDto) {
    return this.studentsService.bulkTransfer(transferDto);
  }

  @Post('bulk/archive')
  @Roles('admin', 'principal')
  bulkArchive(@Body() operationDto: BulkStudentOperationDto) {
    return this.studentsService.bulkArchive(operationDto);
  }

  @Post('bulk/reactivate')
  @Roles('admin', 'principal')
  bulkReactivate(@Body() operationDto: BulkStudentOperationDto) {
    return this.studentsService.bulkReactivate(operationDto);
  }

  @Post('bulk/graduate')
  @Roles('admin', 'principal')
  bulkGraduate(@Body() operationDto: BulkStudentOperationDto) {
    return this.studentsService.bulkGraduate(operationDto);
  }
}
