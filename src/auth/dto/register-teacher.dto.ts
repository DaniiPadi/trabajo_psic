import {
    IsEmail,
    IsString,
    MinLength,
    IsOptional,
    IsInt,
    Min,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RegisterTeacherDto {
    @ApiProperty({ example: 'Dr. María González' })
    @IsString()
    name: string;

    @ApiProperty({ example: 'teacher@example.com' })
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

    @ApiProperty({ example: 35, required: false })
    @IsOptional()
    @IsInt()
    @Min(1)
    age?: number;

    @ApiProperty({ example: 1, description: 'ID de la especialidad' })
    @IsInt()
    @Min(1)
    specialityId: number;

    @ApiProperty({ example: 1, description: 'ID de la carrera' })
    @IsInt()
    @Min(1)
    careerId: number;
}
