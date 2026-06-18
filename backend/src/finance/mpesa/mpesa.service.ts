import { Injectable, Logger, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { lastValueFrom } from 'rxjs';

export interface StkPushResponse {
  MerchantRequestID: string;
  CheckoutRequestID: string;
  ResponseCode: string;
  ResponseDescription: string;
  CustomerMessage: string;
}

interface StkCallback {
  Body: {
    stkCallback: {
      MerchantRequestID: string;
      CheckoutRequestID: string;
      ResultCode: number;
      ResultDesc: string;
      CallbackMetadata?: {
        Item: Array<{
          Name: string;
          Value?: string | number;
        }>;
      };
    };
  };
}

@Injectable()
export class MpesaService {
  private readonly logger = new Logger(MpesaService.name);
  private accessToken: string | null = null;
  private tokenExpiry = 0;

  constructor(private readonly httpService: HttpService) {}

  private get config() {
    return {
      consumerKey: process.env.MPESA_CONSUMER_KEY || '',
      consumerSecret: process.env.MPESA_CONSUMER_SECRET || '',
      passkey: process.env.MPESA_PASSKEY || '',
      shortCode: process.env.MPESA_SHORTCODE || '174379',
      callbackUrl: process.env.MPESA_CALLBACK_URL || 'https://your-domain.com/api/finance/mpesa/callback',
      environment: process.env.MPESA_ENV || 'sandbox',
    };
  }

  private get baseUrl(): string {
    return this.config.environment === 'production'
      ? 'https://api.safaricom.co.ke'
      : 'https://sandbox.safaricom.co.ke';
  }

  private async getAccessToken(): Promise<string> {
    if (this.accessToken && Date.now() < this.tokenExpiry) {
      return this.accessToken;
    }

    const auth = Buffer.from(
      `${this.config.consumerKey}:${this.config.consumerSecret}`,
    ).toString('base64');

    try {
      const response = await lastValueFrom(
        this.httpService.get(`${this.baseUrl}/oauth/v1/generate?grant_type=client_credentials`, {
          headers: { Authorization: `Basic ${auth}` },
        }),
      );
      this.accessToken = response.data.access_token;
      this.tokenExpiry = Date.now() + (response.data.expires_in - 60) * 1000;
      return this.accessToken!;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      this.logger.error(`Failed to get M-Pesa token: ${message}`);
      throw new HttpException('M-Pesa authentication failed', HttpStatus.BAD_GATEWAY);
    }
  }

  private formatPhoneNumber(phone: string): string {
    const cleaned = phone.replace(/[^0-9]/g, '');
    if (cleaned.startsWith('0')) return '254' + cleaned.slice(1);
    if (cleaned.startsWith('254')) return cleaned;
    if (cleaned.startsWith('+254')) return cleaned.slice(1);
    return '254' + cleaned;
  }

  private generateTimestamp(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    return `${year}${month}${day}${hours}${minutes}${seconds}`;
  }

  private generatePassword(timestamp: string): string {
    const str = `${this.config.shortCode}${this.config.passkey}${timestamp}`;
    return Buffer.from(str).toString('base64');
  }

  async stkPush(phoneNumber: string, amount: number, accountReference: string, transactionDesc = 'School Fee Payment'): Promise<StkPushResponse> {
    const token = await this.getAccessToken();
    const timestamp = this.generateTimestamp();
    const password = this.generatePassword(timestamp);

    const payload = {
      BusinessShortCode: this.config.shortCode,
      Password: password,
      Timestamp: timestamp,
      TransactionType: 'CustomerPayBillOnline',
      Amount: Math.round(amount),
      PartyA: this.formatPhoneNumber(phoneNumber),
      PartyB: this.config.shortCode,
      PhoneNumber: this.formatPhoneNumber(phoneNumber),
      CallBackURL: this.config.callbackUrl,
      AccountReference: accountReference.slice(0, 12),
      TransactionDesc: transactionDesc.slice(0, 13),
    };

    try {
      const response = await lastValueFrom(
        this.httpService.post(`${this.baseUrl}/mpesa/stkpush/v1/processrequest`, payload, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      );
      this.logger.log(`STK Push initiated: ${response.data.CheckoutRequestID}`);
      return response.data;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      this.logger.error(`STK Push failed: ${message}`);
      throw new HttpException(
        { message: 'M-Pesa payment initiation failed', error: message },
        HttpStatus.BAD_GATEWAY,
      );
    }
  }

  async queryStatus(checkoutRequestId: string): Promise<{ ResultCode: number; ResultDesc: string }> {
    const token = await this.getAccessToken();
    const timestamp = this.generateTimestamp();
    const password = this.generatePassword(timestamp);

    const payload = {
      BusinessShortCode: this.config.shortCode,
      Password: password,
      Timestamp: timestamp,
      CheckoutRequestID: checkoutRequestId,
    };

    try {
      const response = await lastValueFrom(
        this.httpService.post(`${this.baseUrl}/mpesa/stkpushquery/v1/query`, payload, {
          headers: { Authorization: `Bearer ${token}` },
        }),
      );
      return {
        ResultCode: response.data.ResultCode,
        ResultDesc: response.data.ResultDesc,
      };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      this.logger.error(`Status query failed: ${message}`);
      throw new HttpException('M-Pesa status query failed', HttpStatus.BAD_GATEWAY);
    }
  }

  handleCallback(data: StkCallback): { success: boolean; receiptNumber?: string; message: string } {
    const { stkCallback } = data.Body;
    const { ResultCode, ResultDesc, CallbackMetadata } = stkCallback;

    if (ResultCode !== 0) {
      this.logger.warn(`M-Pesa callback failed: ${ResultDesc}`);
      return { success: false, message: ResultDesc };
    }

    const metadataMap = new Map<string, string | number>();
    if (CallbackMetadata?.Item) {
      for (const item of CallbackMetadata.Item) {
        if (item.Value !== undefined) {
          metadataMap.set(item.Name, item.Value);
        }
      }
    }

    const receiptNumber = metadataMap.get('MpesaReceiptNumber') as string;
    const phoneNumber = metadataMap.get('PhoneNumber') as string;
    const amount = metadataMap.get('Amount') as number;

    this.logger.log(`M-Pesa payment successful: ${receiptNumber} - KES ${amount} from ${phoneNumber}`);
    return { success: true, receiptNumber, message: 'Payment successful' };
  }
}
