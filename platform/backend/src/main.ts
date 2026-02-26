import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import * as compression from 'compression';
import helmet from 'helmet';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');

  // Global prefix
  app.setGlobalPrefix('api/v1');

  // Security
  app.use(helmet());
  app.use(compression());
  app.enableCors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
  });

  // Validation
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  // Swagger
  const config = new DocumentBuilder()
    .setTitle('RWA Tokenization Platform API')
    .setDescription('API para la plataforma de tokenizacion de activos del mundo real')
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('Auth', 'Autenticacion y registro')
    .addTag('Users', 'Gestion de usuarios')
    .addTag('Projects', 'Proyectos de tokenizacion')
    .addTag('Investments', 'Inversiones')
    .addTag('Marketplace', 'Mercado secundario')
    .addTag('Dividends', 'Rendimientos y dividendos')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT || 3001;
  await app.listen(port);
  logger.log(`Servidor corriendo en http://localhost:${port}`);
  logger.log(`Swagger docs en http://localhost:${port}/api/docs`);
}
bootstrap();
