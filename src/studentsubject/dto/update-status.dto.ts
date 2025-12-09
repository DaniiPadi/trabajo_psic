import { IsEnum } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * Estados posibles de una inscripción de estudiante en materia
 */
export enum StudentSubjectStatus {
    ENROLLED = 'enrolled',  // Inscrito (cursando)
    PASSED = 'passed',      // Aprobado
    FAILED = 'failed',      // Reprobado
    WITHDRAWN = 'withdrawn', // Retirado
}

/**
 * DTO para actualizar el estado de una inscripción
 */
export class UpdateStatusDto {
    // Estado de la inscripción (enrolled, passed, failed, withdrawn)
    @ApiProperty({
        description: 'Student subject status',
        enum: StudentSubjectStatus,
        example: StudentSubjectStatus.PASSED,
    })
    @IsEnum(StudentSubjectStatus) // Valida que sea uno de los valores del enum
    status: StudentSubjectStatus;
}
