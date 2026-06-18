import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AIAssistantService } from './ai-assistant.service';
import { AIAssistantController } from './ai-assistant.controller';
import { CompetenciesModule } from '../competencies/competencies.module';
import { AuthModule } from '../auth/auth.module';

@Module({
    imports: [
        ConfigModule,
        CompetenciesModule,
        AuthModule,
    ],
    controllers: [AIAssistantController],
    providers: [AIAssistantService],
    exports: [AIAssistantService],
})
export class AIAssistantModule { }
