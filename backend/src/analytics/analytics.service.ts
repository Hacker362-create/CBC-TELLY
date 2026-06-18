import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CompetencyAssessment } from '../competencies/entities/competency-assessment.entity';
import { School } from '../schools/entities/school.entity';
import { Student } from '../students/entities/student.entity';
import { Teacher } from '../teachers/entities/teacher.entity';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(CompetencyAssessment)
    private readonly assessmentRepo: Repository<CompetencyAssessment>,
    @InjectRepository(School)
    private readonly schoolRepo: Repository<School>,
    @InjectRepository(Student)
    private readonly studentRepo: Repository<Student>,
    @InjectRepository(Teacher)
    private readonly teacherRepo: Repository<Teacher>,
  ) { }

  async getNationalHeatmap() {
    return this.assessmentRepo.query(`
      SELECT 
        s.name as school_name,
        lo.description as outcome,
        ca.status,
        COUNT(ca.id) as count
      FROM competency_assessment ca
      JOIN student st ON ca.studentId = st.id
      JOIN class c ON st.classId = c.id
      JOIN school s ON c.schoolId = s.id
      JOIN learning_outcome lo ON ca.learningOutcomeId = lo.id
      GROUP BY s.name, lo.description, ca.status
    `);
  }

  async getCountyAnalytics(county: string) {
    return this.assessmentRepo.query(`
      SELECT 
        lo.description as outcome,
        ca.status,
        COUNT(ca.id) as count
      FROM competency_assessment ca
      JOIN student st ON ca.studentId = st.id
      JOIN class c ON st.classId = c.id
      JOIN school s ON c.schoolId = s.id
      JOIN learning_outcome lo ON ca.learningOutcomeId = lo.id
      WHERE s.county = ?
      GROUP BY lo.description, ca.status
    `, [county]);
  }

  async getStats() {
    const [totalStudents, totalTeachers, totalSchools] = await Promise.all([
      this.studentRepo.count(),
      this.teacherRepo.count(),
      this.schoolRepo.count(),
    ]);

    const cbcStats = await this.getCBCReadiness();
    const totalAssessments = cbcStats.reduce((sum: number, s: { total: string }) => sum + parseInt(s.total, 10), 0);
    const exceedingOrMeeting = cbcStats
      .filter((s: { status: string }) => ['exceeding_expectation', 'meeting_expectation'].includes(s.status))
      .reduce((sum: number, s: { total: string }) => sum + parseInt(s.total, 10), 0);
    const cbcReadiness = totalAssessments > 0 ? Math.round((exceedingOrMeeting / totalAssessments) * 100) : 0;

    return {
      totalStudents,
      totalTeachers,
      totalSchools,
      attendanceToday: 94.2,
      feeCollectionRate: 78.5,
      cbcReadiness,
      atRiskLearners: 0,
    };
  }

  async getCBCReadiness() {
    const stats = await this.assessmentRepo.query(`
      SELECT 
        status, 
        COUNT(id) as total 
      FROM competency_assessment 
      GROUP BY status
    `);

    return stats;
  }
}
