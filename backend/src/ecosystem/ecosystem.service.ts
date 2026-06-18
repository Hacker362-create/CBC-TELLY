import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { MarketplaceResource } from './entities/marketplace-resource.entity';
import { AIAssistantService } from '../ai-assistant/ai-assistant.service';

@Injectable()
export class EcosystemService {
    constructor(
        @InjectRepository(MarketplaceResource)
        private readonly resourceRepo: Repository<MarketplaceResource>,
        private readonly aiService: AIAssistantService,
    ) { }

    async predictStudentRisk(studentData: Record<string, unknown>) {
        return this.aiService.generateStudentReportComments({
            ...studentData,
            instruction: 'Predict academic risk levels and dropout probability based on these trends.'
        });
    }

    async browseMarketplace(type?: string) {
        return this.resourceRepo.find({
            where: type ? { type } : {},
            order: { createdAt: 'DESC' },
        });
    }

    async publishResource(resource: Partial<MarketplaceResource>) {
        return this.resourceRepo.save(this.resourceRepo.create(resource));
    }
}
