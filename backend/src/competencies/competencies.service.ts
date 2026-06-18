import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Competency } from './entities/competency.entity';
import { Strand } from './entities/strand.entity';
import { SubStrand } from './entities/sub-strand.entity';
import { LearningOutcome } from './entities/learning-outcome.entity';
import { CompetencyAssessment } from './entities/competency-assessment.entity';
import { BulkAssessmentDto } from './dto/bulk-assessment.dto';

@Injectable()
export class CompetenciesService {
  constructor(
    @InjectRepository(Competency)
    private readonly competencyRepo: Repository<Competency>,
    @InjectRepository(Strand)
    private readonly strandRepo: Repository<Strand>,
    @InjectRepository(SubStrand)
    private readonly subStrandRepo: Repository<SubStrand>,
    @InjectRepository(LearningOutcome)
    private readonly outcomeRepo: Repository<LearningOutcome>,
    @InjectRepository(CompetencyAssessment)
    private readonly assessmentRepo: Repository<CompetencyAssessment>,
  ) { }

  // Hierarchy Management
  async createStrand(strand: Partial<Strand>): Promise<Strand> {
    return this.strandRepo.save(this.strandRepo.create(strand));
  }

  async createSubStrand(subStrand: Partial<SubStrand>): Promise<SubStrand> {
    return this.subStrandRepo.save(this.subStrandRepo.create(subStrand));
  }

  async createLearningOutcome(outcome: Partial<LearningOutcome>): Promise<LearningOutcome> {
    return this.outcomeRepo.save(this.outcomeRepo.create(outcome));
  }

  async getCompetencyTree(schoolId: string, grade: string, subject: string) {
    return this.strandRepo.find({
      where: { schoolId, grade, subject },
      relations: ['subStrands', 'subStrands.learningOutcomes'],
    });
  }

  // Assessment Logic
  async bulkAssess(dto: BulkAssessmentDto): Promise<CompetencyAssessment[]> {
    const { learningOutcomeId, schoolId, teacherId, term, academicYear, assessments } = dto;

    const outcome = await this.outcomeRepo.findOneBy({ id: learningOutcomeId });
    if (!outcome) throw new NotFoundException('Learning Outcome not found');

    const assessmentEntities = assessments.map((item) => {
      return this.assessmentRepo.create({
        studentId: item.studentId,
        learningOutcomeId,
        status: item.status,
        teacherObservation: item.teacherObservation,
        schoolId,
        teacherId,
        term,
        academicYear,
        assessmentDate: new Date(),
      });
    });

    return this.assessmentRepo.save(assessmentEntities);
  }

  async getStudentProgress(studentId: string, academicYear: string) {
    return this.assessmentRepo.find({
      where: { studentId, academicYear },
      relations: ['learningOutcome', 'learningOutcome.subStrand', 'learningOutcome.subStrand.strand'],
    });
  }

  // Analytics Logic
  async getStudentAnalytics(studentId: string) {
    const assessments = await this.assessmentRepo.find({
      where: { studentId },
      relations: ['learningOutcome'],
    });

    const strengths = assessments.filter((a) => a.status === ('meeting_expectation' as any) || a.status === ('exceeding_expectation' as any));
    const weaknesses = assessments.filter((a) => a.status === ('below_expectation' as any));

    return {
      totalAssessments: assessments.length,
      strengths: strengths.map((s) => s.learningOutcome.description),
      weaknesses: weaknesses.map((w) => w.learningOutcome.description),
      completionRate: assessments.length > 0 ? (strengths.length / assessments.length) * 100 : 0,
    };
  }

  async getClassHeatmap(classId: string, subject: string) {
    // This would ideally involve joining students and assessments
    // For now, return a summary of statuses for the class
    return this.assessmentRepo
      .createQueryBuilder('assessment')
      .leftJoin('assessment.learningOutcome', 'outcome')
      .leftJoin('outcome.subStrand', 'subStrand')
      .leftJoin('subStrand.strand', 'strand')
      .where('strand.subject = :subject', { subject })
      .select('assessment.status', 'status')
      .addSelect('COUNT(assessment.id)', 'count')
      .groupBy('assessment.status')
      .getRawMany();
  }

  async getSchoolReadiness(schoolId: string) {
    return this.assessmentRepo
      .createQueryBuilder('assessment')
      .where('assessment.schoolId = :schoolId', { schoolId })
      .select('assessment.status', 'status')
      .addSelect('COUNT(assessment.id)', 'count')
      .groupBy('assessment.status')
      .getRawMany();
  }

  async getGrowthTrend(studentId: string, academicYear: string) {
    const assessments = await this.assessmentRepo.find({
      where: { studentId, academicYear },
    });

    const termSummary: Record<number, { total: number, count: number }> = {};
    assessments.forEach(a => {
      if (!termSummary[a.term]) termSummary[a.term] = { total: 0, count: 0 };
      termSummary[a.term].total += this.statusToScore(a.status);
      termSummary[a.term].count += 1;
    });

    return Object.entries(termSummary).map(([term, stats]) => ({
      term: parseInt(term, 10),
      mastery: (stats.total / stats.count) * 100,
    })).sort((a, b) => a.term - b.term);
  }

  private statusToScore(status: string): number {
    const scores: Record<string, number> = {
      achieved: 1.0,
      partially_achieved: 0.75,
      in_progress: 0.5,
      not_yet_achieved: 0.25,
      not_started: 0,
    };
    return scores[status] || 0;
  }

  // Plain English Translation for Parents
  translateStatusToPlainEnglish(status: string): string {
    const translations: Record<string, string> = {
      achieved: 'Doing great! Mastered this skill.',
      partially_achieved: 'Making steady progress. Getting there!',
      in_progress: 'Started learning this. Stay tuned.',
      not_yet_achieved: 'Needs a bit more practice and support.',
      not_started: 'Ready to start learning this soon.',
    };
    return translations[status] || status;
  }

  // Legacy/Basic Methods
  create(competency: Competency): Promise<Competency> {
    return this.competencyRepo.save(competency);
  }

  findAll(): Promise<Competency[]> {
    return this.competencyRepo.find();
  }

  findOne(id: string): Promise<Competency | null> {
    return this.competencyRepo.findOneBy({ id });
  }
}