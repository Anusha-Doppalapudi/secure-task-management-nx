import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Organization, Task, User } from './entities';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth.module';
import { TasksController } from './tasks.controller';
import { AuditController } from './audit.controller';
import { APP_GUARD, Reflector } from '@nestjs/core';
import { RbacGuard } from '@stm/auth';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'sqlite',
        database: process.env.DB_PATH || 'apps/api/data.sqlite',
        entities: [Organization, User, Task],
        synchronize: true
      })
    }),
    TypeOrmModule.forFeature([Organization, User, Task]),
    AuthModule
  ],
  controllers: [TasksController, AuditController],
  providers: [
    Reflector,
    { provide: APP_GUARD, useClass: RbacGuard }
  ]
})
export class AppModule {}
