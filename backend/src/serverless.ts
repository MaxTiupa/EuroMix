import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ExpressAdapter } from '@nestjs/platform-express';
import type { Request, Response } from 'express';
import express from 'express';
import { AppModule } from './app.module';

/**
 * Serverless entry (Vercel): the Nest app is created once per warm instance
 * and reused; Vercel calls `handler` for every request instead of `app.listen()`.
 */
let server: Promise<express.Express> | null = null;

async function bootstrap() {
  const instance = express();
  const app = await NestFactory.create(AppModule, new ExpressAdapter(instance), { logger: ['error', 'warn'] });
  app.useGlobalPipes(new ValidationPipe());
  app.enableCors();
  await app.init();
  return instance;
}

export async function handler(req: Request, res: Response) {
  server ??= bootstrap();
  const app = await server;
  app(req, res);
}
