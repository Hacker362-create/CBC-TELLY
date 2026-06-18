import { Module } from '@nestjs/common';
import { SyncService } from './sync.service';
import { SyncController } from './sync.controller';
import { AttendanceModule } from '../attendance/attendance.module';
import { CompetenciesModule } from '../competencies/competencies.module';
import { AuthModule } from '../auth/auth.module';

@Module({
    imports: [
        AttendanceModule,
        CompetenciesModule,
        AuthModule,
    ],
    controllers: [SyncController],
    providers: [SyncService],
})
export class SyncModule { }
