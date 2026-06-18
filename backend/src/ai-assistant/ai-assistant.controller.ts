import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AIAssistantService } from './ai-assistant.service';
import {
  GenerateAssessmentDto,
  GenerateLessonPlanDto,
  GenerateReportCommentsDto,
} from './dto/ai-assistant.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@ApiTags('AI Assistant')
@Controller('ai-assistant')
@UseGuards(JwtAuthGuard, RolesGuard)
export class AIAssistantController {
    constructor(private readonly aiAssistantService: AIAssistantService) { }

    @Post('lesson-plan')
    @Roles('teacher', 'admin')
    @ApiOperation({ summary: 'Generate a CBC lesson plan' })
    @ApiResponse({ status: 201, description: 'Generated lesson plan' })
    generateLessonPlan(@Body() dto: GenerateLessonPlanDto) {
        return this.aiAssistantService.generateLessonPlan(dto);
    }

    @Post('assessment')
    @Roles('teacher', 'admin')
    @ApiOperation({ summary: 'Generate a CBC assessment' })
    @ApiResponse({ status: 201, description: 'Generated assessment' })
    generateAssessment(@Body() dto: GenerateAssessmentDto) {
        return this.aiAssistantService.generateAssessment(dto);
    }

    @Post('report-comments')
    @Roles('teacher', 'admin')
    @ApiOperation({ summary: 'Generate student report comments' })
    @ApiResponse({ status: 201, description: 'Generated report comments' })
    generateReportComments(@Body() dto: GenerateReportCommentsDto) {
        return this.aiAssistantService.generateStudentReportComments(dto.studentData);
    }
}
