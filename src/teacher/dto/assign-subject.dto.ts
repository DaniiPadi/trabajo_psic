import { IsInt, IsPositive } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

/**
 * DTO para asignar una materia a un profesor
 */
export class AssignSubjectDto {
    // ID de la materia a asignar
    @ApiProperty({
        description: 'Subject ID to assign to teacher',
        example: 1,
    })
    @IsInt()
    @IsPositive()
    subjectId: number;
}
