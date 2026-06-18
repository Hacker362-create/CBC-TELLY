import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FinanceService } from './finance.service';
import { FinanceController } from './finance.controller';
import { MpesaService } from './mpesa/mpesa.service';
import { FeeStructure } from './entities/fee-structure.entity';
import { FeePayment } from './entities/fee-payment.entity';
import { Invoice } from './entities/invoice.entity';
import { Receipt } from './entities/receipt.entity';
import { Statement } from './entities/statement.entity';
import { StudentsModule } from '../students/students.module';
import { AuthModule } from '../auth/auth.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([FeeStructure, FeePayment, Invoice, Receipt, Statement]),
        HttpModule,
        StudentsModule,
        AuthModule,
    ],
    controllers: [FinanceController],
    providers: [FinanceService, MpesaService],
    exports: [FinanceService],
})
export class FinanceModule { }
