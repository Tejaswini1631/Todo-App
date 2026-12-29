
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule, ObserveInstrument } from './app.module.js';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });
  app.enableCors();

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  const config = new DocumentBuilder()
  .setTitle('Todo Management API')
  .setDescription('Todo application API documentation')
  .setVersion('1.0')
  .addBearerAuth(
    {
       type: 'http',
      scheme: 'bearer',
      bearerFormat: 'JWT',

    },
    'access-token',
  )
  .build();

const document = SwaggerModule.createDocument(app, config);

SwaggerModule.setup('api-docs', app, document);
console.log('Swagger documentation configured at /api-docs');
 await app.listen(process.env.PORT || 3001, '0.0.0.0');
}

await bootstrap();
