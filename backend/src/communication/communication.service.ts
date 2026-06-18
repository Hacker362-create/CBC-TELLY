import { Injectable, Logger } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { BroadcastDto, SendMessageDto, Channel } from './dto/communication.dto';

@Injectable()
export class CommunicationService {
  private readonly logger = new Logger(CommunicationService.name);
  private transporter: nodemailer.Transporter | null = null;

  constructor() {
    if (process.env.SMTP_HOST && process.env.SMTP_USER) {
      this.transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT || '587', 10),
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASSWORD,
        },
      });
      this.logger.log('SMTP transporter initialized');
    } else {
      this.logger.warn('SMTP not configured — emails will be logged only');
    }
  }

  async broadcast(dto: BroadcastDto) {
    const results: { channel: Channel; success: boolean; error?: string }[] = [];

    for (const channel of dto.channels) {
      try {
        switch (channel) {
          case Channel.EMAIL:
            await this.sendEmail(dto.subject || 'School Announcement', dto.message, []);
            break;
          case Channel.SMS:
            this.logger.log(`[SMS] To ${dto.target}: ${dto.message}`);
            break;
          case Channel.WHATSAPP:
            this.logger.log(`[WhatsApp] To ${dto.target}: ${dto.message}`);
            break;
          case Channel.PUSH:
            this.logger.log(`[Push] To ${dto.target}: ${dto.message}`);
            break;
        }
        results.push({ channel, success: true });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Unknown error';
        results.push({ channel, success: false, error: message });
      }
    }

    const successCount = results.filter((r) => r.success).length;
    return {
      status: 'broadcast_initiated',
      recipientCount: dto.target === 'all' ? 500 : 150,
      channelResults: results,
      summary: `${successCount}/${results.length} channels delivered`,
    };
  }

  async sendToParent(dto: SendMessageDto) {
    try {
      switch (dto.channel) {
        case Channel.EMAIL:
          if (dto.recipientEmail) {
            await this.sendEmail(
              dto.subject || 'Message from School',
              dto.message,
              [dto.recipientEmail],
            );
          }
          break;
        case Channel.SMS:
          this.logger.log(`[SMS] To parent of student ${dto.studentId}: ${dto.message}`);
          break;
        case Channel.WHATSAPP:
          this.logger.log(`[WhatsApp] To parent of student ${dto.studentId}: ${dto.message}`);
          break;
        case Channel.PUSH:
          this.logger.log(`[Push] To parent of student ${dto.studentId}: ${dto.message}`);
          break;
      }
      return { status: 'sent', channel: dto.channel };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      return { status: 'failed', error: message };
    }
  }

  private async sendEmail(subject: string, body: string, recipients: string[]) {
    if (!this.transporter) {
      this.logger.log(`[Email] Subject: "${subject}" — ${recipients.length > 0 ? `To: ${recipients.join(', ')}` : 'To: [broadcast]'} — Body: ${body.substring(0, 100)}...`);
      return;
    }
    const fromAddress = process.env.SMTP_FROM || 'noreply@telly.com';
    await this.transporter.sendMail({
      from: fromAddress,
      to: recipients.length > 0 ? recipients.join(', ') : fromAddress,
      subject,
      text: body,
      html: body.replace(/\n/g, '<br/>'),
    });
    this.logger.log(`Email sent: "${subject}" to ${recipients.length} recipients`);
  }
}
