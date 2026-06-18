import { Injectable } from '@nestjs/common';
import { AttendanceService } from '../attendance/attendance.service';
import { CompetenciesService } from '../competencies/competencies.service';
import { BulkAttendanceDto } from '../attendance/dto/bulk-attendance.dto';
import { BulkAssessmentDto } from '../competencies/dto/bulk-assessment.dto';

@Injectable()
export class SyncService {
    constructor(
        private readonly attendanceService: AttendanceService,
        private readonly competenciesService: CompetenciesService,
    ) { }

    async syncAttendance(records: BulkAttendanceDto[]) {
        for (const record of records) {
            await this.attendanceService.bulkRecord(record);
        }
        return { success: true, processed: records.length };
    }

    async syncAssessments(records: BulkAssessmentDto[]) {
        for (const record of records) {
            await this.competenciesService.bulkAssess(record);
        }
        return { success: true, processed: records.length };
    }
}
