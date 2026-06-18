import { Module } from '@nestjs/common';
import { AIAssistantModule } from '../ai-assistant/ai-assistant.module';
import { AnalyticsModule } from '../analytics/analytics.module';
import { EcosystemModule } from '../ecosystem/ecosystem.module';

@Module({
  imports: [AIAssistantModule, EcosystemModule, AnalyticsModule],
  exports: [AIAssistantModule, EcosystemModule, AnalyticsModule],
})
export class IntelligenceModule {}
