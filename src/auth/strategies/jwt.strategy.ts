import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { JwtPayload } from '../interfaces/jwt-payload.interface';
import { PrismaUsersService } from '../../prisma/prisma-users.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(
        private readonly prismaUsers: PrismaUsersService,
        private readonly configService: ConfigService,
    ) {
        super({
            jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
            ignoreExpiration: false,
            secretOrKey: configService.get<string>('JWT_SECRET') || 'default-secret',
        });
    }

    async validate(payload: JwtPayload) {
        const { id } = payload;

        const user = await this.prismaUsers.user.findUnique({
            where: { id },
            include: { role: true },
        });

        if (!user) {
            throw new UnauthorizedException('Token not valid');
        }

        if (user.status !== 'active') {
            throw new UnauthorizedException('User is inactive');
        }

        return { id: user.id, email: user.email, role: user.role.name };
    }
}
