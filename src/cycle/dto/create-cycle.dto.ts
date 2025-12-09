import { IsString, IsInt, Min, IsBoolean, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCycleDto {
    @ApiProperty({ example: '2025-1' })
    @IsString()
    name: string;

    @ApiProperty({ example: 2025 })
    @IsInt()
    @Min(2000)
    year: number;

    @ApiProperty({ example: 1, description: '1 o 2 (semestre)' })
    @IsInt()
    @Min(1)
    period: number;

    @ApiProperty({ example: '2025-01-15T00:00:00Z' })
    @IsDateString()
    startDate: string;

    @ApiProperty({ example: '2025-06-30T00:00:00Z' })
    @IsDateString()
    endDate: string;

    @ApiProperty({ example: false, required: false })
    @IsBoolean()
    isActive?: boolean;
}
