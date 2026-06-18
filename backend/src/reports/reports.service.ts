import { Injectable, NotFoundException } from '@nestjs/common';
import * as PDFDocument from 'pdfkit';
import { StudentsService } from '../students/students.service';
import { CompetenciesService } from '../competencies/competencies.service';
import { AttendanceService } from '../attendance/attendance.service';

@Injectable()
export class ReportsService {
    constructor(
        private readonly studentsService: StudentsService,
        private readonly competenciesService: CompetenciesService,
        private readonly attendanceService: AttendanceService,
    ) { }

    async generateStudentReport(studentId: string, term: number, year: string): Promise<Buffer> {
        const student = await this.studentsService.findOne(+studentId);
        if (!student) throw new NotFoundException('Student not found');

        const assessments = await this.competenciesService.getStudentProgress(studentId, year);
        const attendance = await this.attendanceService.findByStudent(studentId);

        const totalDays = attendance.length;
        const presentDays = attendance.filter(a => a.status === 'present').length;

        // Subject Mastery Calculation
        const subjectMastery: Record<string, { total: number, count: number }> = {};
        assessments.forEach(a => {
            const subject = a.learningOutcome.subStrand.strand.subject;
            if (!subjectMastery[subject]) subjectMastery[subject] = { total: 0, count: 0 };

            const score = this.getStatusScore(a.status);
            subjectMastery[subject].total += score;
            subjectMastery[subject].count += 1;
        });

        return new Promise((resolve) => {
            const doc = new PDFDocument({ margin: 50, size: 'A4' });
            const chunks: any[] = [];

            doc.on('data', (chunk) => chunks.push(chunk));
            doc.on('end', () => resolve(Buffer.concat(chunks)));

            // --- PREMIUM HEADER ---
            doc.rect(0, 0, doc.page.width, 100).fill('#1a237e');
            doc.fillColor('#ffffff').font('Helvetica-Bold').fontSize(24).text('CBC STUDENT PROGRESS REPORT', 0, 35, { align: 'center' });
            doc.fontSize(12).font('Helvetica').text('Excellence in Competency-Based Education', { align: 'center' });
            doc.moveDown(4);

            // --- STUDENT INFO BOX ---
            doc.fillColor('#000000');
            doc.rect(50, 120, 500, 80).stroke('#eeeeee');
            doc.font('Helvetica-Bold').fontSize(14).text(`${student.firstName} ${student.lastName}`, 70, 135);
            doc.font('Helvetica').fontSize(10).fillColor('#666666').text(`Grade: ${student.class.name} | School: ${student.class.school.name}`);
            doc.text(`Term: ${term} | Academic Year: ${year}`);

            // Attendance highlight
            const rate = totalDays > 0 ? (presentDays / totalDays) : 0;
            doc.fillColor(rate > 0.9 ? '#2e7d32' : '#c62828');
            doc.font('Helvetica-Bold').text(`Attendance: ${(rate * 100).toFixed(1)}%`, 450, 135);
            doc.fillColor('#000000');
            doc.moveDown(5);

            // --- SUBJECT MASTERY TABLE ---
            doc.fontSize(16).font('Helvetica-Bold').text('SUBJECT MASTERY OVERVIEW', 50);
            doc.moveDown(0.5);

            let currentY = doc.y;
            Object.entries(subjectMastery).forEach(([subject, stats]) => {
                const mastery = (stats.total / stats.count) * 100;
                doc.fontSize(11).font('Helvetica').text(subject, 70, currentY);

                // Progress Bar
                doc.rect(200, currentY, 200, 10).fill('#eeeeee');
                doc.rect(200, currentY, 2 * mastery, 10).fill(this.getMasteryColor(mastery));

                doc.fillColor('#000000').text(`${mastery.toFixed(0)}%`, 410, currentY);
                currentY += 20;

                if (currentY > 700) { doc.addPage(); currentY = 50; }
            });

            doc.moveDown(2);

            // --- COMPETENCY DETAILS ---
            doc.fontSize(16).font('Helvetica-Bold').text('DETAILED ASSESSMENT', 50);
            doc.moveDown(0.5);

            assessments.forEach((assessment) => {
                if (doc.y > 700) doc.addPage();

                const subject = assessment.learningOutcome.subStrand.strand.subject;
                doc.rect(50, doc.y, 500, 45).fill('#f5f5f5');
                doc.fillColor('#000000').font('Helvetica-Bold').fontSize(10).text(subject, 60, doc.y + 10);
                doc.font('Helvetica').text(assessment.learningOutcome.description, 60, doc.y + 2);

                // Status Badge
                const badgeColor = this.getStatusColor(assessment.status);
                doc.rect(460, doc.y - 12, 80, 15).fill(badgeColor);
                doc.fillColor('#ffffff').fontSize(8).text(assessment.status.replace('_', ' ').toUpperCase(), 460, doc.y - 10, { width: 80, align: 'center' });

                doc.fillColor('#000000');
                doc.moveDown(2);
            });

            // Footer
            doc.fontSize(8).fillColor('#999999').text(`Generated via CBC-TELLY Platform on ${new Date().toLocaleDateString()}`, 0, doc.page.height - 40, { align: 'center' });

            doc.end();
        });
    }

    private getStatusScore(status: string): number {
        switch (status) {
            case 'achieved': return 1.0;
            case 'partially_achieved': return 0.75;
            case 'in_progress': return 0.5;
            case 'not_yet_achieved': return 0.25;
            default: return 0;
        }
    }

    private getMasteryColor(mastery: number): string {
        if (mastery >= 90) return '#2e7d32'; // Excellent
        if (mastery >= 70) return '#1976d2'; // Good
        if (mastery >= 50) return '#fbc02d'; // Progressing
        return '#c62828'; // Needs Improvement
    }

    private getStatusColor(status: string): string {
        switch (status) {
            case 'achieved': return '#2e7d32';
            case 'partially_achieved': return '#1976d2';
            case 'in_progress': return '#fbc02d';
            case 'not_yet_achieved': return '#c62828';
            default: return '#999999';
        }
    }
}
