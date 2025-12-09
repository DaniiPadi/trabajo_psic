import { IsInt, IsPositive } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO para inscribir un estudiante en una materia
 */
export class CreateStudentSubjectDto {
    // ID del perfil del estudiante
    @ApiProperty({
        description: 'Student Profile ID',
        example: 1,
    })
    @IsInt()
    @IsPositive()
    studentProfileId: number;

    // ID de la materia en la que se inscribe
    @ApiProperty({
        description: 'Subject ID',
        example: 1,
    })
    @IsInt()
    @IsPositive()
    subjectId: number;
}
