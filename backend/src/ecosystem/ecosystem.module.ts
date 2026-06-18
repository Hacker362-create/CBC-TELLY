import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EcosystemService } from './ecosystem.service';
import { EcosystemController } from './ecosystem.controller';
import { MarketplaceResource } from './entities/marketplace-resource.entity';
import { AIAssistantModule } from '../ai-assistant/ai-assistant.module';
import { AuthModule } from '../auth/auth.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([MarketplaceResource]),
        AIAssistantModule,
        AuthModule,
    ],
    controllers: [EcosystemController],
    providers: [EcosystemService],
})
export class EcosystemModule { }
