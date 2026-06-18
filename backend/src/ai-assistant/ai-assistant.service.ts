import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { GoogleGenerativeAI } from '@google/generative-ai';

type GenerativeModel = ReturnType<GoogleGenerativeAI['getGenerativeModel']>;

@Injectable()
export class AIAssistantService {
    private genAI: GoogleGenerativeAI;
    private model: GenerativeModel;

    constructor(private configService: ConfigService) {
        const apiKey = this.configService.get<string>('GEMINI_API_KEY');
        if (!apiKey) {
            throw new Error('GEMINI_API_KEY is not defined in environment');
        }
        this.genAI = new GoogleGenerativeAI(apiKey);
        this.model = this.genAI.getGenerativeModel({ model: 'gemini-pro' });
    }

    async generateLessonPlan(dto: {
        grade: string;
        subject: string;
        strand: string;
        subStrand: string;
        learningOutcome: string;
    }) {
        const prompt = `
      You are an expert educator specializing in the Kenyan Competency-Based Curriculum (CBC).
      Generate a comprehensive Lesson Plan for:
      Grade: ${dto.grade}
      Subject: ${dto.subject}
      Strand: ${dto.strand}
      Sub-Strand: ${dto.subStrand}
      Learning Outcome: ${dto.learningOutcome}

      Include:
      1. Learning Objectives (SMART)
      2. Key Competencies to be developed
      3. Learning Resources needed
      4. Introduction (5 mins)
      5. Lesson Development (Activities)
      6. Conclusion & Summary
      7. Assessment Task
      8. Homework/Extended Learning

      Format the output clearly for a teacher.
    `;

        try {
            const result = await this.model.generateContent(prompt);
            const response = await result.response;
            return response.text();
        } catch (error) {
            console.error('Gemini API Error:', error);
            throw new InternalServerErrorException('Failed to generate lesson plan');
        }
    }

    async generateAssessment(dto: {
        grade: string;
        subject: string;
        learningOutcome: string;
        type: 'rubric' | 'checklist' | 'test';
    }) {
        const prompt = `
      As a CBC assessment expert, generate a ${dto.type} for:
      Grade: ${dto.grade}
      Subject: ${dto.subject}
      Learning Outcome: ${dto.learningOutcome}

      Provide clear criteria and levels of achievement (Exceeding, Meeting, Approaching, Below Expectations).
    `;

        try {
            const result = await this.model.generateContent(prompt);
            const response = await result.response;
            return response.text();
        } catch (error) {
            throw new InternalServerErrorException('Failed to generate assessment');
        }
    }

    async generateStudentReportComments(studentData: Record<string, unknown>) {
        const prompt = `
      Analyze this student's assessment data and generate professional, encouraging CBC report comments.
      Data: ${JSON.stringify(studentData)}
      
      Provide:
      - Strengths
      - Areas for Improvement
      - Recommendations for Parents
      Keep it encouraging and aligned with CBC philosophies.
    `;

        try {
            const result = await this.model.generateContent(prompt);
            const response = await result.response;
            return response.text();
        } catch (error) {
            throw new InternalServerErrorException('Failed to generate report comments');
        }
    }
}
