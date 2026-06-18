import { IsString, IsEnum, IsArray, IsOptional } from 'class-validator';

export enum Channel {
  PUSH = 'push',
  SMS = 'sms',
  WHATSAPP = 'whatsapp',
  EMAIL = 'email',
}

export enum BroadcastTarget {
  ALL = 'all',
  PARENTS = 'parents',
  TEACHERS = 'teachers',
}

export class BroadcastDto {
  @IsString()
  schoolId!: string;

  @IsEnum(BroadcastTarget)
  target!: BroadcastTarget;

  @IsArray()
  @IsEnum(Channel, { each: true })
  channels!: Channel[];

  @IsString()
  message!: string;

  @IsOptional()
  @IsString()
  subject?: string;
}

export class SendMessageDto {
  @IsString()
  studentId!: string;

  @IsEnum(Channel)
  channel!: Channel;

  @IsString()
  message!: string;

  @IsOptional()
  @IsString()
  subject?: string;

  @IsOptional()
  @IsString()
  recipientEmail?: string;
}
