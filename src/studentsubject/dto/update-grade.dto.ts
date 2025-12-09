import { IsNumber, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO para actualizar la calificación de un estudiante en una materia
 */
export class UpdateGradeDto {
    // Calificación del estudiante (0-100, permite 2 decimales)
    @ApiProperty({
        description: 'Grade (0-100)',
        example: 85.5,
        minimum: 0,
        maximum: 100,
    })
    @IsNumber({ maxDecimalPlaces: 2 }) // Máximo 2 decimales
    @Min(0) // Mínimo 0
    @Max(100) // Máximo 100
    grade: number;
}
