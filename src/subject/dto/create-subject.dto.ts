import { IsString, IsInt, Min, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSubjectDto {
    @ApiProperty({ example: 'Programación I' })
    @IsString()
    name: string;

    @ApiProperty({ example: 1, description: 'ID de la carrera' })
    @IsInt()
    @Min(1)
    careerId: number;

    @ApiProperty({ example: 1, description: 'Número del ciclo' })
    @IsInt()
    @Min(1)
    cicleNumber: number;

    @ApiProperty({ example: 1, description: 'ID del ciclo académico', required: false })
    @IsOptional()
    @IsInt()
    @Min(1)
    cycleId?: number;
}
