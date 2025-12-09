import { Module } from '@nestjs/common';
import { StudentService } from './student.service';
import { StudentController } from './student.controller';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';

/**
 * Módulo de estudiantes
 * Importa PrismaModule para acceso a BD y AuthModule para autenticación
 */
@Module({
    imports: [PrismaModule, AuthModule],
    controllers: [StudentController],
    providers: [StudentService],
    exports: [StudentService], // Exporta el servicio para uso en otros módulos
})
export class StudentModule { }
