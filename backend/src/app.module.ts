import { APP_GUARD, Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { ThrottlerGuard, ThrottlerModule } from '@nestjs/throttler';
import { TypeOrmModule } from '@nestjs/typeorm';
import { envSchema } from './config/env.validation';
import { typeOrmConfig } from './database/typeorm.config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { AdministrationModule } from './administration/administration.module';
import { EducationModule } from './education/education.module';
import { IntelligenceModule } from './intelligence/intelligence.module';
import { OperationsModule } from './operations/operations.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validationSchema: envSchema,
      validationOptions: {
        allowUnknown: true,
        abortEarly: false,
      },
    }),
    ThrottlerModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        throttlers: [
          {
            ttl: config.get<number>('RATE_LIMIT_TTL_MS', 60000),
            limit: config.get<number>('RATE_LIMIT_MAX', 60),
            skipIf: () => config.get<boolean>('ENABLE_RATE_LIMIT', true) === false,
          },
        ],
        errorMessage: 'Rate limit exceeded',
      }),
    }),
    AuthModule,
    UsersModule,
    TypeOrmModule.forRoot(typeOrmConfig),
    EducationModule,
    AdministrationModule,
    OperationsModule,
    IntelligenceModule,
  ],
  controllers: [AppController],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ThrottlerGuard,
    },
    AppService,
  ],
})
export class AppModule {}
