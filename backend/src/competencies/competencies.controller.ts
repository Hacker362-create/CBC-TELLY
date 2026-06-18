import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { CompetenciesService } from './competencies.service';
import { BulkAssessmentDto } from './dto/bulk-assessment.dto';
import { CreateLearningOutcomeDto } from './dto/create-learning-outcome.dto';
import { CreateStrandDto } from './dto/create-strand.dto';
import { CreateSubStrandDto } from './dto/create-sub-strand.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { MultiTenantGuard } from '../common/guards/multi-tenant.guard';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('Competencies HQ')
@Controller('competencies')
@UseGuards(JwtAuthGuard, RolesGuard, MultiTenantGuard)
export class CompetenciesController {
  constructor(private readonly competenciesService: CompetenciesService) { }

  @Post('strands')
  @Roles('admin')
  @ApiOperation({ summary: 'Create a new CBC Strand' })
  createStrand(@Body() dto: CreateStrandDto) {
    return this.competenciesService.createStrand(dto);
  }

  @Post('sub-strands')
  @Roles('admin')
  @ApiOperation({ summary: 'Create a new CBC Sub-Strand' })
  createSubStrand(@Body() dto: CreateSubStrandDto) {
    return this.competenciesService.createSubStrand(dto);
  }

  @Post('learning-outcomes')
  @Roles('admin')
  @ApiOperation({ summary: 'Create a new Learning Outcome' })
  createLearningOutcome(@Body() dto: CreateLearningOutcomeDto) {
    return this.competenciesService.createLearningOutcome(dto);
  }

  @Get('tree')
  @ApiOperation({ summary: 'Get full competency tree for a subject/grade' })
  getTree(
    @Query('schoolId') schoolId: string,
    @Query('grade') grade: string,
    @Query('subject') subject: string,
  ) {
    return this.competenciesService.getCompetencyTree(schoolId, grade, subject);
  }

  @Post('assess/bulk')
  @Roles('teacher', 'admin')
  @ApiOperation({ summary: 'Bulk record assessments for a class' })
  bulkAssess(@Body() dto: BulkAssessmentDto) {
    return this.competenciesService.bulkAssess(dto);
  }

  @Get('student/:id/progress')
  @ApiOperation({ summary: 'Get student progress report' })
  async getStudentProgress(
    @Param('id') studentId: string,
    @Query('academicYear') academicYear: string,
  ) {
    const progress = await this.competenciesService.getStudentProgress(studentId, academicYear);
    return progress.map(p => ({
      ...p,
      plainEnglishStatus: this.competenciesService.translateStatusToPlainEnglish(p.status)
    }));
  }

  @Get('student/:id/analytics')
  @ApiOperation({ summary: 'Get student competency analytics' })
  getStudentAnalytics(@Param('id') studentId: string) {
    return this.competenciesService.getStudentAnalytics(studentId);
  }

  @Get('class/:id/heatmap')
  @ApiOperation({ summary: 'Get class-level competency heatmap' })
  getClassHeatmap(
    @Param('id') classId: string,
    @Query('subject') subject: string,
  ) {
    return this.competenciesService.getClassHeatmap(classId, subject);
  }

  @Get('school/:id/readiness')
  @ApiOperation({ summary: 'Get school-level CBC readiness' })
  getSchoolReadiness(@Param('id') schoolId: string) {
    return this.competenciesService.getSchoolReadiness(schoolId);
  }

  @Get('student/:id/growth-trend')
  @ApiOperation({ summary: 'Get student growth trend' })
  getGrowthTrend(
    @Param('id') studentId: string,
    @Query('academicYear') academicYear: string,
  ) {
    return this.competenciesService.getGrowthTrend(studentId, academicYear);
  }

  @Get()
  @ApiOperation({ summary: 'List all competencies' })
  findAll() {
    return this.competenciesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get competency by ID' })
  findOne(@Param('id') id: string) {
    return this.competenciesService.findOne(id);
  }
}
