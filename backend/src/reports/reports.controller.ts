import { Controller, Get, Param, Query, Res, UseGuards } from '@nestjs/common';
import { Response } from 'express';
import { ReportsService } from './reports.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('reports')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ReportsController {
    constructor(private readonly reportsService: ReportsService) { }

    @Get('student/:id')
    @Roles('admin', 'teacher', 'parent')
    async generateStudentReport(
        @Param('id') studentId: string,
        @Query('term') term: string,
        @Query('year') year: string,
        @Res() res: Response,
    ) {
        const buffer = await this.reportsService.generateStudentReport(
            studentId,
            parseInt(term, 10),
            year,
        );

        res.set({
            'Content-Type': 'application/pdf',
            'Content-Disposition': `attachment; filename=report-${studentId}.pdf`,
            'Content-Length': buffer.length,
        });

        res.end(buffer);
    }
}
