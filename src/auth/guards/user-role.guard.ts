import {
    CanActivate,
    ExecutionContext,
    Injectable,
    ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Observable } from 'rxjs';

/**
 * Guard para verificar que el usuario tenga el rol requerido
 * Se usa en combinación con el decorator @RoleProtected()
 */
@Injectable()
export class UserRoleGuard implements CanActivate {
    constructor(private readonly reflector: Reflector) { }

    canActivate(
        context: ExecutionContext,
    ): boolean | Promise<boolean> | Observable<boolean> {
        // Obtiene los roles permitidos del metadata del endpoint
        const validRoles: string[] = this.reflector.get(
            'roles',
            context.getHandler(),
        );

        // Si no hay roles especificados, permite el acceso
        if (!validRoles || validRoles.length === 0) {
            return true;
        }

        // Obtiene el usuario del request (inyectado por JWT strategy)
        const request = context.switchToHttp().getRequest();
        const user = request.user;

        // Verifica que el usuario exista en el request
        if (!user) {
            throw new ForbiddenException('User not found in request');
        }

        // Verifica si el rol del usuario está en la lista de roles permitidos
        const hasRole = validRoles.includes(user.role);

        if (!hasRole) {
            throw new ForbiddenException(
                `User role '${user.role}' is not authorized to access this resource. Required roles: ${validRoles.join(', ')}`,
            );
        }

        return true; // Usuario autorizado
    }
}
