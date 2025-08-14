import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as express from 'express';
import * as cors from 'cors';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  app.use(cors());
  app.use(express.json());
  const port = Number(process.env.PORT || 3333);
  await app.listen(port);
  console.log(`API running at http://localhost:${port}`);
}
bootstrap();
