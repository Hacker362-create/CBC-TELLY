import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { FeeStructure } from './entities/fee-structure.entity';
import { FeePayment } from './entities/fee-payment.entity';
import { Invoice, InvoiceStatus } from './entities/invoice.entity';
import { Receipt } from './entities/receipt.entity';
import { Statement } from './entities/statement.entity';
import { CreateInvoiceDto, FindInvoicesDto } from './dto/invoice.dto';
import { CreateReceiptDto, FindReceiptsDto } from './dto/receipt.dto';
import { CreateStatementDto, FindStatementsDto } from './dto/statement.dto';
import { MpesaCallbackDto } from './dto/mpesa.dto';
import { MpesaService, StkPushResponse } from './mpesa/mpesa.service';
import { StudentsService } from '../students/students.service';
import { PaymentMethod } from './entities/fee-payment.entity';

@Injectable()
export class FinanceService {
    private readonly logger = new Logger(FinanceService.name);

    constructor(
        @InjectRepository(FeeStructure)
        private readonly structureRepo: Repository<FeeStructure>,
        @InjectRepository(FeePayment)
        private readonly paymentRepo: Repository<FeePayment>,
        @InjectRepository(Invoice)
        private readonly invoiceRepo: Repository<Invoice>,
        @InjectRepository(Receipt)
        private readonly receiptRepo: Repository<Receipt>,
        @InjectRepository(Statement)
        private readonly statementRepo: Repository<Statement>,
        private readonly studentsService: StudentsService,
        private readonly mpesaService: MpesaService,
    ) { }

    async createFeeStructure(dto: Partial<FeeStructure>) {
        return this.structureRepo.save(this.structureRepo.create(dto));
    }

    async recordPayment(dto: Partial<FeePayment>) {
        const payment = await this.paymentRepo.save(this.paymentRepo.create({
            studentId: dto.studentId,
            amount: dto.amount,
            method: dto.method,
            transactionReference: dto.transactionReference,
            isReconciled: dto.isReconciled ?? false,
            mpesaCallbackData: dto.mpesaCallbackData,
        }));

        const receipt = await this.createReceipt({
            studentId: payment.studentId,
            paymentId: payment.id,
            amount: payment.amount,
            method: payment.method,
            transactionReference: payment.transactionReference,
            applyToInvoice: true,
        });

        return { payment, receipt };
    }

    async getStudentBalance(studentId: string, classId: string, year: string, term: number) {
        const structure = await this.findFeeStructure(classId, year, term);

        if (!structure) return { balance: 0, totalDue: 0, totalPaid: 0 };

        const totalDue = this.calculateFeeStructureTotal(structure);
        const totalPaid = await this.getTotalPaid(studentId);

        return {
            totalDue,
            totalPaid,
            balance: Math.max(totalDue - totalPaid, 0),
        };
    }

    async createInvoice(dto: CreateInvoiceDto): Promise<Invoice> {
        const structure = await this.findFeeStructure(dto.classId, dto.academicYear, dto.term);
        const totalAmount = this.calculateFeeStructureTotal(structure);
        const totalPaid = await this.getTotalPaid(dto.studentId);
        const balance = Math.max(totalAmount - totalPaid, 0);

        return this.invoiceRepo.save(this.invoiceRepo.create({
            studentId: dto.studentId,
            academicYear: dto.academicYear,
            term: dto.term,
            classId: dto.classId,
            totalAmount,
            amountPaid: totalPaid,
            balance,
            status: dto.status ?? (balance <= 0 ? InvoiceStatus.PAID : InvoiceStatus.ISSUED),
            dueDate: dto.dueDate,
            notes: dto.notes,
        }));
    }

    async findInvoices(filters: FindInvoicesDto): Promise<Invoice[]> {
        return this.invoiceRepo.find({
            where: this.buildInvoiceWhere(filters),
            relations: ['student'],
            order: { issuedAt: 'DESC' },
        });
    }

    async findOneInvoice(id: string): Promise<Invoice> {
        const invoice = await this.invoiceRepo.findOne({
            where: { id },
            relations: ['student'],
        });

        if (!invoice) {
            throw new NotFoundException(`Invoice with id ${id} not found`);
        }

        return invoice;
    }

    async markInvoicePaid(id: string): Promise<Invoice> {
        const invoice = await this.findOneInvoice(id);
        invoice.status = InvoiceStatus.PAID;
        invoice.amountPaid = invoice.totalAmount;
        invoice.balance = 0;
        return this.invoiceRepo.save(invoice);
    }

    async createReceipt(dto: CreateReceiptDto): Promise<Receipt> {
        const payment = await this.findPaymentForReceipt(dto);
        const existingReceipt = await this.receiptRepo.findOne({ where: { paymentId: payment.id } });
        if (existingReceipt) {
            return existingReceipt;
        }

        const invoice = dto.invoiceId ? await this.findInvoiceForReceipt(dto.invoiceId) : null;
        const receiptData: any = {
            studentId: dto.studentId,
            paymentId: payment.id,
            payment,
            invoiceId: invoice?.id,
            receiptNumber: await this.nextReceiptNumber(),
            amount: dto.amount ?? payment.amount,
            method: dto.method ?? payment.method,
            transactionReference: dto.transactionReference ?? payment.transactionReference,
            issuedAt: dto.issuedAt ? new Date(dto.issuedAt) : new Date(),
            notes: dto.notes,
        };

        if (invoice) {
            receiptData.invoice = invoice;
        }

        const receiptEntity = this.receiptRepo.create();
        Object.assign(receiptEntity, receiptData);
        const receipt = await this.receiptRepo.save(receiptEntity);

        if (invoice && (dto.applyToInvoice ?? true)) {
            const amountPaid = this.toNumber(invoice.amountPaid) + this.toNumber(receipt.amount);
            const balance = Math.max(this.toNumber(invoice.totalAmount) - amountPaid, 0);
            await this.invoiceRepo.update(invoice.id, {
                amountPaid,
                balance,
                status: balance <= 0 ? InvoiceStatus.PAID : invoice.status,
            });
        }

        return receipt;
    }

    async findReceipts(filters: FindReceiptsDto): Promise<Receipt[]> {
        return this.receiptRepo.find({
            where: this.buildReceiptWhere(filters),
            relations: ['student', 'payment', 'invoice'],
            order: { issuedAt: 'DESC' },
        });
    }

    async findOneReceipt(id: string): Promise<Receipt> {
        const receipt = await this.receiptRepo.findOne({
            where: { id },
            relations: ['student', 'payment', 'invoice'],
        });

        if (!receipt) {
            throw new NotFoundException(`Receipt with id ${id} not found`);
        }

        return receipt;
    }

    async createStatement(dto: CreateStatementDto): Promise<Statement> {
        const student = await this.studentsService.findOne(Number(dto.studentId));
        const classId = dto.classId ?? String(student.class.id);
        const structure = await this.findFeeStructure(classId, dto.academicYear, dto.term);
        const charges = this.calculateFeeStructureTotal(structure);
        const payments = await this.getTotalPaid(dto.studentId);
        const openingBalance = 0;
        const closingBalance = openingBalance + charges - payments;

        return this.statementRepo.save(this.statementRepo.create({
            studentId: dto.studentId,
            classId,
            academicYear: dto.academicYear,
            term: dto.term,
            openingBalance,
            charges,
            payments,
            closingBalance,
            notes: dto.notes,
        }));
    }

    async findStatements(filters: FindStatementsDto): Promise<Statement[]> {
        return this.statementRepo.find({
            where: this.buildStatementWhere(filters),
            relations: ['student'],
            order: { generatedAt: 'DESC' },
        });
    }

    async findOneStatement(id: string): Promise<Statement> {
        const statement = await this.statementRepo.findOne({
            where: { id },
            relations: ['student'],
        });

        if (!statement) {
            throw new NotFoundException(`Statement with id ${id} not found`);
        }

        return statement;
    }

    async initiateMpesaPayment(studentId: string, amount: number, phoneNumber: string) {
        const result = await this.mpesaService.stkPush(phoneNumber, amount, `STU-${studentId}`);
        if (result.ResponseCode === '0') {
            this.paymentRepo.save(this.paymentRepo.create({
                studentId,
                amount,
                method: PaymentMethod.MPESA,
                transactionReference: result.CheckoutRequestID,
                mpesaCallbackData: result,
                isReconciled: false,
            }));
        }
        return result;
    }

    async handleMpesaCallback(dto: MpesaCallbackDto) {
        const { success, receiptNumber, message } = this.mpesaService.handleCallback(dto);
        if (success && receiptNumber) {
            const checkoutId = dto.Body.stkCallback.CheckoutRequestID;
            const payment = await this.paymentRepo.findOne({
                where: { transactionReference: checkoutId },
            });
            if (payment) {
                payment.transactionReference = receiptNumber;
                payment.isReconciled = true;
                payment.mpesaCallbackData = dto;
                await this.paymentRepo.save(payment);
                await this.createReceipt({
                    studentId: payment.studentId,
                    paymentId: payment.id,
                    amount: payment.amount,
                    method: PaymentMethod.MPESA,
                    transactionReference: receiptNumber,
                    applyToInvoice: true,
                });
            }
        }
        return { success, message };
    }

    async queryMpesaStatus(checkoutRequestId: string) {
        return this.mpesaService.queryStatus(checkoutRequestId);
    }

    private async findFeeStructure(classId: string, academicYear: string, term: number): Promise<FeeStructure | null> {
        return this.structureRepo.findOne({
            where: { classId, academicYear, term },
        });
    }

    private calculateFeeStructureTotal(structure: FeeStructure | null): number {
        if (!structure) return 0;

        return this.toNumber(structure.tuitionFee) +
            this.toNumber(structure.transportFee) +
            this.toNumber(structure.mealsFee) +
            this.toNumber(structure.activityFee);
    }

    private async getTotalPaid(studentId: string): Promise<number> {
        const payments = await this.paymentRepo.find({
            where: { studentId },
        });

        return payments.reduce((acc, p) => acc + this.toNumber(p.amount), 0);
    }

    private async findPaymentForReceipt(dto: CreateReceiptDto): Promise<FeePayment> {
        if (dto.paymentId) {
            const payment = await this.paymentRepo.findOne({ where: { id: dto.paymentId } });
            if (!payment) {
                throw new NotFoundException(`Payment with id ${dto.paymentId} not found`);
            }
            return payment;
        }

        const payment = await this.paymentRepo.findOne({
            where: { studentId: dto.studentId },
            order: { paymentDate: 'DESC' },
        });

        if (!payment) {
            throw new NotFoundException(`No payment found for student ${dto.studentId}`);
        }

        return payment;
    }

    private async findInvoiceForReceipt(invoiceId: string): Promise<Invoice> {
        const invoice = await this.invoiceRepo.findOne({ where: { id: invoiceId } });

        if (!invoice) {
            throw new NotFoundException(`Invoice with id ${invoiceId} not found`);
        }

        return invoice;
    }

    private async nextReceiptNumber(): Promise<string> {
        const count = await this.receiptRepo.count();
        return `RCP-${String(count + 1).padStart(6, '0')}`;
    }

    private buildInvoiceWhere(filters: FindInvoicesDto): any {
        const where: any = {};

        if (filters.studentId) where.studentId = filters.studentId;
        if (filters.classId) where.classId = filters.classId;
        if (filters.academicYear) where.academicYear = filters.academicYear;
        if (filters.term) where.term = filters.term;
        if (filters.status) where.status = filters.status;

        return where;
    }

    private buildReceiptWhere(filters: FindReceiptsDto): any {
        const where: any = {};

        if (filters.studentId) where.studentId = filters.studentId;
        if (filters.invoiceId) where.invoiceId = filters.invoiceId;

        return where;
    }

    private buildStatementWhere(filters: FindStatementsDto): any {
        const where: any = {};

        if (filters.studentId) where.studentId = filters.studentId;
        if (filters.classId) where.classId = filters.classId;
        if (filters.academicYear) where.academicYear = filters.academicYear;
        if (filters.term) where.term = filters.term;

        return where;
    }

    private toNumber(value: unknown): number {
        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed : 0;
    }
}
