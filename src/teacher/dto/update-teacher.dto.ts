import { IsInt, IsPositive, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

/**
 * DTO para actualizar el perfil de un profesor
 * Permite cambiar la especialidad o carrera asignada
 */
export class UpdateTeacherDto {
    // ID de la especialidad del profesor (opcional)
    @ApiPropertyOptional({
        description: 'Speciality ID',
        example: 1,
    })
    @IsOptional()
    @IsInt()
    @IsPositive()
    specialityId?: number;

    // ID de la carrera a la que pertenece (opcional)
    @ApiPropertyOptional({
        description: 'Career ID',
        example: 1,
    })
    @IsOptional()
    @IsInt()
    @IsPositive()
    careerId?: number;
}
