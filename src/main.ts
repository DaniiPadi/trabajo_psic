// Importa dotenv para cargar variables de entorno desde .env
import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

/**
 * Función principal que inicia la aplicación NestJS
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Habilita CORS para permitir peticiones desde otros dominios
  app.enableCors();

  // Configura validación global para todos los endpoints
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true, // Transforma los payloads a las instancias de DTO
      whitelist: true, // Remueve propiedades que no están en el DTO
      forbidNonWhitelisted: true, // Lanza error si hay propiedades extra
    }),
  );

  // Configuración de Swagger para documentación de API
  const config = new DocumentBuilder()
    .setTitle('Sistema Universitario API')
    .setDescription('API para gestión universitaria con autenticación JWT y tres bases de datos')
    .setVersion('1.0')
    // Tags para organizar endpoints en Swagger
    .addTag('Auth', 'Authentication endpoints')
    .addTag('Students', 'Student management')
    .addTag('Teachers', 'Teacher management')
    .addTag('Student Subjects', 'Student enrollment and grades')
    .addTag('Careers', 'Career management')
    .addTag('Specialities', 'Speciality management')
    .addTag('Cycles', 'Academic cycle management')
    .addTag('Subjects', 'Subject management')
    .addBearerAuth() // Habilita autenticación con Bearer token en Swagger
    .build();

  // Genera y monta la documentación Swagger en /api
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  // Inicia el servidor en el puerto especificado (default: 3000)
  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  // Muestra URLs útiles en consola
  console.log(`\n🚀 Application is running on: http://localhost:${port}`);
  console.log(`📚 Swagger documentation: http://localhost:${port}/api\n`);
}
bootstrap();

