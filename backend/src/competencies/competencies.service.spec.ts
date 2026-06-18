import { Test, TestingModule } from '@nestjs/testing';
import { getRepositoryToken } from '@nestjs/typeorm';
import { CompetenciesService } from './competencies.service';
import { Competency } from './entities/competency.entity';
import { Strand } from './entities/strand.entity';
import { SubStrand } from './entities/sub-strand.entity';
import { LearningOutcome } from './entities/learning-outcome.entity';
import { CompetencyAssessment } from './entities/competency-assessment.entity';

describe('CompetenciesService', () => {
    let service: CompetenciesService;

    const mockRepo = {
        create: jest.fn().mockImplementation(dto => dto),
        save: jest.fn().mockImplementation(dto => Promise.resolve(dto)),
        findOneBy: jest.fn(),
    };

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                CompetenciesService,
                { provide: getRepositoryToken(Competency), useValue: mockRepo },
                { provide: getRepositoryToken(Strand), useValue: mockRepo },
                { provide: getRepositoryToken(SubStrand), useValue: mockRepo },
                { provide: getRepositoryToken(LearningOutcome), useValue: mockRepo },
                { provide: getRepositoryToken(CompetencyAssessment), useValue: mockRepo },
            ],
        }).compile();

        service = module.get<CompetenciesService>(CompetenciesService);
    });

    it('should be defined', () => {
        expect(service).toBeDefined();
    });

    describe('bulkAssess', () => {
        it('should create and save multiple assessments', async () => {
            const dto = {
                learningOutcomeId: 'outcome-uuid',
                schoolId: 'school-uuid',
                teacherId: 'teacher-uuid',
                term: 1,
                academicYear: '2026',
                assessments: [
                    { studentId: 'student-1', status: 'achieved' as any },
                    { studentId: 'student-2', status: 'in_progress' as any },
                ],
            };

            mockRepo.findOneBy.mockResolvedValue({ id: 'outcome-uuid' });

            const result = await service.bulkAssess(dto);

            expect(result).toHaveLength(2);
            expect(mockRepo.save).toHaveBeenCalled();
        });
    });
});
