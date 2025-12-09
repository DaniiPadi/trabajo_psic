import { applyDecorators, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UserRoleGuard } from '../guards/user-role.guard';
import { RoleProtected } from './role-protected.decorator';

/**
 * Decorator compuesto que combina autenticación JWT y autorización por roles
 * Uso: @Auth('ADMIN', 'TEACHER') - Solo permite acceso a ADMIN y TEACHER
 * Aplica automáticamente AuthGuard (JWT) y UserRoleGuard (roles)
 */
export function Auth(...roles: string[]) {
    return applyDecorators(
        RoleProtected(...roles), // Establece los roles permitidos
        UseGuards(AuthGuard(), UserRoleGuard), // Aplica ambos guards
    );
}
