import { Module } from '@nestjs/common';
import { CommunicationModule } from '../communication/communication.module';
import { FinanceModule } from '../finance/finance.module';
import { PortfoliosModule } from '../portfolios/portfolios.module';
import { ReportsModule } from '../reports/reports.module';
import { SyncModule } from '../sync/sync.module';

@Module({
  imports: [FinanceModule, CommunicationModule, PortfoliosModule, ReportsModule, SyncModule],
  exports: [FinanceModule, CommunicationModule, PortfoliosModule, ReportsModule, SyncModule],
})
export class OperationsModule {}
