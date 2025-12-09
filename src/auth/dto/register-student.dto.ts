import {
    IsEmail,
    IsString,
    MinLength,
    IsOptional,
    IsInt,
    Min,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterStudentDto {
    @ApiProperty({ example: 'Juan Pérez' })
    @IsString()
    name: string;

    @ApiProperty({ example: 'student@example.com' })
    @IsEmail()
    email: string;

    @ApiProperty({ example: 'password123' })
    @IsString()
    @MinLength(6)
    password: string;

    @ApiProperty({ example: '0999999999', required: false })
    @IsOptional()
    @IsString()
    phone?: string;

    @ApiProperty({ example: 20, required: false })
    @IsOptional()
    @IsInt()
    @Min(1)
    age?: number;

    @ApiProperty({ example: 1, description: 'ID de la carrera' })
    @IsInt()
    @Min(1)
    careerId: number;

    @ApiProperty({ example: 1, description: 'Ciclo actual del estudiante' })
    @IsInt()
    @Min(1)
    currentCicle: number;
}
