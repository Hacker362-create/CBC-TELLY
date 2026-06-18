import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();
    const status = exception instanceof HttpException
      ? exception.getStatus()
      : HttpStatus.INTERNAL_SERVER_ERROR;

    const message = exception instanceof HttpException
      ? exception.message
      : 'Internal server error';

    if (status >= HttpStatus.INTERNAL_SERVER_ERROR) {
      this.logger.error(message, exception instanceof Error ? exception.stack : undefined);
    }

    const responseBody: Record<string, unknown> = {
      statusCode: status,
      timestamp: new Date().toISOString(),
      path: request.url,
      message,
    };

    if (status < HttpStatus.INTERNAL_SERVER_ERROR) {
      const exceptionResponse = exception instanceof HttpException
        ? exception.getResponse()
        : null;

      if (typeof exceptionResponse === 'object' && exceptionResponse !== null) {
        const details = (exceptionResponse as Record<string, unknown>).message
          ?? (exceptionResponse as Record<string, unknown>).error;

        if (details) {
          responseBody.details = details;
        }
      }
    }

    response.status(status).json(responseBody);
  }
}
