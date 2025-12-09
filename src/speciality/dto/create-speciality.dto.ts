import { IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSpecialityDto {
    @ApiProperty({ example: 'Desarrollo de Software' })
    @IsString()
    name: string;

    @ApiProperty({ example: 'Especialidad en desarrollo de aplicaciones', required: false })
    @IsOptional()
    @IsString()
    description?: string;
}
