import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiExcludeEndpoint } from '@nestjs/swagger';
import { FinanceService } from './finance.service';
import { CreateInvoiceDto, FindInvoicesDto } from './dto/invoice.dto';
import { CreateReceiptDto, FindReceiptsDto } from './dto/receipt.dto';
import { CreateStatementDto, FindStatementsDto } from './dto/statement.dto';
import { InitiateStkDto, MpesaCallbackDto } from './dto/mpesa.dto';
import { CreateFeeStructureDto, QueryMpesaDto, RecordPaymentDto } from './dto/payment.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { MultiTenantGuard } from '../common/guards/multi-tenant.guard';

@ApiTags('Finance')
@Controller('finance')
@UseGuards(JwtAuthGuard, RolesGuard, MultiTenantGuard)
export class FinanceController {
    constructor(private readonly financeService: FinanceService) { }

    @Post('fee-structure')
    @Roles('admin')
    @ApiOperation({ summary: 'Create a new fee structure' })
    createStructure(@Body() dto: CreateFeeStructureDto) {
        return this.financeService.createFeeStructure(dto);
    }

    @Post('pay')
    @Roles('admin', 'parent')
    @ApiOperation({ summary: 'Record a fee payment and issue a receipt' })
    recordPayment(@Body() dto: RecordPaymentDto) {
        return this.financeService.recordPayment(dto);
    }

    @Get('student/:id/balance')
    @Roles('admin', 'teacher', 'parent')
    @ApiOperation({ summary: 'Get student fee balance' })
    getBalance(
        @Param('id') studentId: string,
        @Query('classId') classId: string,
        @Query('year') year: string,
        @Query('term') term: string,
    ) {
        return this.financeService.getStudentBalance(
            studentId,
            classId,
            year,
            parseInt(term, 10),
        );
    }

    @Post('invoices')
    @Roles('admin')
    @ApiOperation({ summary: 'Create an invoice from the fee structure' })
    createInvoice(@Body() dto: CreateInvoiceDto) {
        return this.financeService.createInvoice(dto);
    }

    @Get('invoices')
    @Roles('admin', 'teacher', 'parent')
    @ApiOperation({ summary: 'List invoices' })
    findInvoices(@Query() filters: FindInvoicesDto) {
        return this.financeService.findInvoices(filters);
    }

    @Get('invoices/:id')
    @Roles('admin', 'teacher', 'parent')
    @ApiOperation({ summary: 'Get one invoice' })
    findOneInvoice(@Param('id') id: string) {
        return this.financeService.findOneInvoice(id);
    }

    @Post('invoices/:id/mark-paid')
    @Roles('admin')
    @ApiOperation({ summary: 'Mark an invoice as paid' })
    markInvoicePaid(@Param('id') id: string) {
        return this.financeService.markInvoicePaid(id);
    }

    @Post('receipts')
    @Roles('admin', 'parent')
    @ApiOperation({ summary: 'Create a receipt for a payment' })
    createReceipt(@Body() dto: CreateReceiptDto) {
        return this.financeService.createReceipt(dto);
    }

    @Get('receipts')
    @Roles('admin', 'teacher', 'parent')
    @ApiOperation({ summary: 'List receipts' })
    findReceipts(@Query() filters: FindReceiptsDto) {
        return this.financeService.findReceipts(filters);
    }

    @Get('receipts/:id')
    @Roles('admin', 'teacher', 'parent')
    @ApiOperation({ summary: 'Get one receipt' })
    findOneReceipt(@Param('id') id: string) {
        return this.financeService.findOneReceipt(id);
    }

    @Post('statements')
    @Roles('admin', 'teacher', 'parent')
    @ApiOperation({ summary: 'Generate a student fee statement' })
    createStatement(@Body() dto: CreateStatementDto) {
        return this.financeService.createStatement(dto);
    }

    @Get('statements')
    @Roles('admin', 'teacher', 'parent')
    @ApiOperation({ summary: 'List generated statements' })
    findStatements(@Query() filters: FindStatementsDto) {
        return this.financeService.findStatements(filters);
    }

    @Get('statements/:id')
    @Roles('admin', 'teacher', 'parent')
    @ApiOperation({ summary: 'Get one statement' })
    findOneStatement(@Param('id') id: string) {
        return this.financeService.findOneStatement(id);
    }

    @Post('mpesa/stk')
    @Roles('admin', 'parent')
    @ApiOperation({ summary: 'Initiate M-Pesa STK Push to customer phone' })
    initiateStk(@Body() dto: InitiateStkDto) {
        return this.financeService.initiateMpesaPayment(dto.studentId, dto.amount, dto.phoneNumber);
    }

    @Post('mpesa/callback')
    @ApiExcludeEndpoint()
    @ApiOperation({ summary: 'M-Pesa STK Push callback endpoint' })
    mpesaCallback(@Body() dto: MpesaCallbackDto) {
        return this.financeService.handleMpesaCallback(dto);
    }

    @Post('mpesa/query')
    @Roles('admin')
    @ApiOperation({ summary: 'Query M-Pesa transaction status' })
    queryMpesa(@Body() dto: QueryMpesaDto) {
        return this.financeService.queryMpesaStatus(dto.checkoutRequestId);
    }
}
