import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  app.enableCors({
    origin: ['http://localhost:3000'], // frontend URL
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true, // if you're using cookies or auth headers
  });

  app.useGlobalPipes(new ValidationPipe());
  await app.listen(4000);
}

bootstrap();