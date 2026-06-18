import { Injectable, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { TimetableEntry } from './entities/timetable-entry.entity';

@Injectable()
export class AcademicService {
    constructor(
        @InjectRepository(TimetableEntry)
        private readonly timetableRepo: Repository<TimetableEntry>,
    ) { }

    async addTimetableEntry(dto: Partial<TimetableEntry>) {
        // Basic conflict check
        const existing = await this.timetableRepo.findOne({
            where: {
                teacherId: dto.teacherId,
                dayOfWeek: dto.dayOfWeek,
                startTime: dto.startTime,
            },
        });

        if (existing) {
            throw new ConflictException('Teacher is already allocated at this time');
        }

        return this.timetableRepo.save(this.timetableRepo.create(dto));
    }

    async getClassTimetable(classId: string) {
        return this.timetableRepo.find({
            where: { classId },
            order: { dayOfWeek: 'ASC', startTime: 'ASC' },
        });
    }

    async getTeacherSchedule(teacherId: string) {
        return this.timetableRepo.find({
            where: { teacherId },
            order: { dayOfWeek: 'ASC', startTime: 'ASC' },
        });
    }
}
