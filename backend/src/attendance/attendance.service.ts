import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Attendance, AttendanceStatus } from './entities/attendance.entity';
import { AttendanceSession } from './entities/attendance-session.entity';
import { AttendanceReason } from './entities/attendance-reason.entity';
import { BulkAttendanceDto } from './dto/bulk-attendance.dto';

@Injectable()
export class AttendanceService {
  constructor(
    @InjectRepository(Attendance)
    private readonly attendanceRepo: Repository<Attendance>,
    @InjectRepository(AttendanceSession)
    private readonly sessionRepo: Repository<AttendanceSession>,
    @InjectRepository(AttendanceReason)
    private readonly reasonRepo: Repository<AttendanceReason>,
  ) { }

  async createSession(session: Partial<AttendanceSession>): Promise<AttendanceSession> {
    return this.sessionRepo.save(this.sessionRepo.create(session));
  }

  async bulkRecord(dto: BulkAttendanceDto): Promise<Attendance[]> {
    const { classId, schoolId, date, term, academicYear, records } = dto;

    // Create or find session
    let session = await this.sessionRepo.findOne({
      where: { classId, schoolId, date: new Date(date) },
    });

    if (!session) {
      session = await this.sessionRepo.save(
        this.sessionRepo.create({
          classId,
          schoolId,
          date: new Date(date),
          term,
          academicYear,
        }),
      );
    }

    const attendanceEntities = records.map((record) => {
      return this.attendanceRepo.create({
        studentId: record.studentId,
        schoolId,
        sessionId: session!.id,
        status: record.status,
        reasonId: record.reasonId,
        notes: record.notes,
      });
    });

    // Use save with chunking or transaction for high performance if needed
    // For MSP, direct save is fine
    return this.attendanceRepo.save(attendanceEntities);
  }

  async getAttendanceReport(schoolId: string, startDate: Date, endDate: Date) {
    return this.attendanceRepo
      .createQueryBuilder('attendance')
      .leftJoinAndSelect('attendance.session', 'session')
      .where('attendance.schoolId = :schoolId', { schoolId })
      .andWhere('session.date BETWEEN :startDate AND :endDate', { startDate, endDate })
      .getMany();
  }

  async getAtRiskLearners(schoolId: string) {
    // Learners with high absence rate
    const stats = await this.attendanceRepo
      .createQueryBuilder('attendance')
      .where('attendance.schoolId = :schoolId', { schoolId })
      .select('attendance.studentId', 'studentId')
      .addSelect('COUNT(attendance.id)', 'total')
      .addSelect(
        `SUM(CASE WHEN attendance.status = '${AttendanceStatus.ABSENT}' THEN 1 ELSE 0 END)`,
        'absences',
      )
      .groupBy('attendance.studentId')
      .getRawMany();

    return stats.filter((s) => (s.absences / s.total) > 0.2); // 20% absence threshold
  }

  // Basic/Legacy Methods
  async findAll(): Promise<Attendance[]> {
    return this.attendanceRepo.find({ relations: ['session'] });
  }

  async findByStudent(studentId: string): Promise<Attendance[]> {
    return this.attendanceRepo.find({
      where: { studentId },
      relations: ['session'],
    });
  }
}