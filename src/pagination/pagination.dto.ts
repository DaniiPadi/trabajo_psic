import { Type } from 'class-transformer';
import { IsOptional, IsInt, Min, Max } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

/**
 * DTO para paginación reutilizable en todos los endpoints
 * Permite controlar qué página y cuántos elementos mostrar
 */
export class PaginationDto {
    // Número de página (opcional, por defecto 1)
    @ApiPropertyOptional({
        description: 'Page number',
        minimum: 1,
        default: 1,
        example: 1,
    })
    @IsOptional()
    @Type(() => Number) // Transforma el string de query param a número
    @IsInt()
    @Min(1) // La página mínima es 1
    page?: number = 1;

    // Cantidad de elementos por página (opcional, por defecto 10, máximo 100)
    @ApiPropertyOptional({
        description: 'Number of items per page',
        minimum: 1,
        maximum: 100,
        default: 10,
        example: 10,
    })
    @IsOptional()
    @Type(() => Number) // Transforma el string de query param a número
    @IsInt()
    @Min(1)
    @Max(100) // Limita a máximo 100 elementos para evitar sobrecarga
    limit?: number = 10;
}
