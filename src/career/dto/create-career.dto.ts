import { IsString, IsInt, Min } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCareerDto {
    @ApiProperty({ example: 'Ingeniería en Sistemas' })
    @IsString()
    name: string;

    @ApiProperty({ example: 10, description: 'Total de ciclos de la carrera' })
    @IsInt()
    @Min(1)
    totalCicles: number;

    @ApiProperty({ example: 5, description: 'Duración en años' })
    @IsInt()
    @Min(1)
    durationYears: number;
}
