import { IsInt, IsPositive } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO para actualizar el perfil de un estudiante
 * Solo permite actualizar el ciclo actual
 */
export class UpdateStudentDto {
    // Ciclo académico actual del estudiante (ej: 1, 2, 3, etc.)
    @ApiProperty({
        description: 'Current academic cycle/semester the student is in',
        example: 3,
        minimum: 1,
    })
    @IsInt() // Debe ser un número entero
    @IsPositive() // Debe ser positivo (mayor a 0)
    currentCicle: number;
}
