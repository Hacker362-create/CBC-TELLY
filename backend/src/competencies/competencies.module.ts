import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CompetenciesController } from './competencies.controller';
import { CompetenciesService } from './competencies.service';
import { Competency } from './entities/competency.entity';
import { CompetencyAssessment } from './entities/competency-assessment.entity';
import { Strand } from './entities/strand.entity';
import { SubStrand } from './entities/sub-strand.entity';
import { LearningOutcome } from './entities/learning-outcome.entity';
import { AssessmentEvidence } from './entities/assessment-evidence.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Competency,
      CompetencyAssessment,
      Strand,
      SubStrand,
      LearningOutcome,
      AssessmentEvidence,
    ]),
  ],
  controllers: [CompetenciesController],
  providers: [CompetenciesService],
  exports: [CompetenciesService],
})
export class CompetenciesModule { }
