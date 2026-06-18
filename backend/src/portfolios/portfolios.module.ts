import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PortfoliosService } from './portfolios.service';
import { PortfoliosController } from './portfolios.controller';
import { LearningTimelineEntry } from './entities/learning-timeline-entry.entity';
import { AuthModule } from '../auth/auth.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([LearningTimelineEntry]),
        AuthModule,
    ],
    controllers: [PortfoliosController],
    providers: [PortfoliosService],
    exports: [PortfoliosService],
})
export class PortfoliosModule { }
