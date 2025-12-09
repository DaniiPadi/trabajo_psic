import { SetMetadata } from '@nestjs/common';

// Clave para almacenar los roles en el metadata
export const META_ROLES = 'roles';

/**
 * Decorator para especificar qué roles pueden acceder a un endpoint
 * Uso: @RoleProtected('ADMIN', 'TEACHER')
 */
export const RoleProtected = (...args: string[]) => {
    return SetMetadata(META_ROLES, args);
};
