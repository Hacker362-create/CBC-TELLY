import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { LearningTimelineEntry, EntryType } from './entities/learning-timeline-entry.entity';

@Injectable()
export class PortfoliosService {
    constructor(
        @InjectRepository(LearningTimelineEntry)
        private readonly entryRepo: Repository<LearningTimelineEntry>,
    ) { }

    async addEntry(entry: Partial<LearningTimelineEntry>) {
        return this.entryRepo.save(this.entryRepo.create(entry));
    }

    async getTimeline(studentId: string) {
        return this.entryRepo.find({
            where: { studentId },
            order: { date: 'DESC' },
        });
    }

    async getGrowthAnalytics(studentId: string) {
        // SQLite compatible growth analytics
        return this.entryRepo.query(`
      SELECT 
        academicYear, 
        term, 
        COUNT(id) as activities_count,
        group_concat(type) as activity_types
      FROM learning_timeline_entry
      WHERE studentId = ?
      GROUP BY academicYear, term
      ORDER BY academicYear ASC, term ASC
    `, [studentId]);
    }
}
