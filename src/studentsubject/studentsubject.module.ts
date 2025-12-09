import { Module } from '@nestjs/common';
import { StudentSubjectService } from './studentsubject.service';
import { StudentSubjectController } from './studentsubject.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';

/**
 * Módulo de inscripciones de estudiantes en materias
 * Gestiona enrollments, calificaciones y estados
 */
@Module({
    imports: [PrismaModule, AuthModule],
    controllers: [StudentSubjectController],
    providers: [StudentSubjectService],
    exports: [StudentSubjectService],
})
export class StudentSubjectModule { }
