import { Module } from '@nestjs/common';
import { ConfigModule } from "@nestjs/config";
import { envSchema } from './env/env';
import { ThrottlerModule } from '@nestjs/throttler';
import { ApiThrottlerGuard } from './auth/api-throttler.guard';
import { APP_GUARD } from '@nestjs/core';
import { HttpModule } from './http/modules/http.module';

@Module({
  imports: [
    ThrottlerModule.forRoot([
      {
          ttl: 60000,
          limit: 20
      }
    ]),
    ConfigModule.forRoot({
      validate: (env) => envSchema.parse(env),
      isGlobal: true,
      ignoreEnvFile: process.env.NODE_ENV === 'test',
    }),
    HttpModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ApiThrottlerGuard
    }
  ]
})
export class AppModule {}
