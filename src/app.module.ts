import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { StudentModule } from './student/student.module';
import { TeacherModule } from './teacher/teacher.module';
import { StudentSubjectModule } from './studentsubject/studentsubject.module';
import { CareerModule } from './career/career.module';
import { SpecialityModule } from './speciality/speciality.module';
import { CycleModule } from './cycle/cycle.module';
import { SubjectModule } from './subject/subject.module';

/**
 * Módulo raíz de la aplicación
 * Importa y configura todos los módulos del sistema
 */
@Module({
  imports: [
    // ConfigModule: Carga variables de entorno (.env) de forma global
    ConfigModule.forRoot({
      isGlobal: true, // Hace que ConfigService esté disponible en toda la app
      envFilePath: '.env',
    }),
    // Módulos de base de datos y autenticación
    PrismaModule,  // Servicios de Prisma para las 3 bases de datos
    AuthModule,    // Autenticación JWT y registro de usuarios
    // Módulos de gestión de perfiles
    StudentModule,        // CRUD de estudiantes
    TeacherModule,        // CRUD de profesores y asignación de materias
    StudentSubjectModule, // Inscripciones y calificaciones
    // Módulos académicos
    CareerModule,      // CRUD de carreras
    SpecialityModule,  // CRUD de especialidades
    CycleModule,       // CRUD de ciclos académicos
    SubjectModule,     // CRUD de materias
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
