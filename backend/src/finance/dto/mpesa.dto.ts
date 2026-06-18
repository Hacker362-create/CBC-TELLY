import { IsString, IsNumber, Min, IsOptional } from 'class-validator';

export class InitiateStkDto {
  @IsString()
  studentId!: string;

  @IsNumber()
  @Min(1)
  amount!: number;

  @IsString()
  phoneNumber!: string;
}

export class MpesaCallbackDto {
  Body!: {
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
