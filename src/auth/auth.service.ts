import {
    Injectable,
    ConflictException,
    UnauthorizedException,
    InternalServerErrorException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcryptjs';
import { PrismaUsersService } from '../prisma/prisma-users.service';
import { PrismaProfilesService } from '../prisma/prisma-profiles.service';
import { LoginDto } from './dto/login.dto';
import { RegisterStudentDto } from './dto/register-student.dto';
import { RegisterTeacherDto } from './dto/register-teacher.dto';
import { JwtPayload } from './interfaces/jwt-payload.interface';

@Injectable()
export class AuthService {
    constructor(
        private readonly prismaUsers: PrismaUsersService,
        private readonly prismaProfiles: PrismaProfilesService,
        private readonly jwtService: JwtService,
        private readonly configService: ConfigService,
    ) { }

    async registerStudent(registerStudentDto: RegisterStudentDto) {
        try {
            const existingUser = await this.prismaUsers.user.findUnique({
                where: { email: registerStudentDto.email },
            });

            if (existingUser) {
                throw new ConflictException('Email already registered');
            }

            const hashedPassword = bcrypt.hashSync(registerStudentDto.password, 10);

            const user = await this.prismaUsers.user.create({
                data: {
                    name: registerStudentDto.name,
                    email: registerStudentDto.email,
                    password: hashedPassword,
                    phone: registerStudentDto.phone,
                    age: registerStudentDto.age,
                    roleId: 3, // 3 = STUDENT
                },
            });

            // Create UserReference and StudentProfile in profiles DB
            await this.prismaProfiles.userReference.create({
                data: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    roleId: user.roleId,
                    status: user.status,
                    studentProfile: {
                        create: {
                            careerId: registerStudentDto.careerId,
                            currentCicle: registerStudentDto.currentCicle,
                        },
                    },
                },
            });

            // Remove password from response
            const { password, ...userWithoutPassword } = user;
            return {
                message: 'Student registered successfully',
                user: userWithoutPassword,
            };
        } catch (error) {
            this.handleDBErrors(error);
        }
    }

    async registerTeacher(registerTeacherDto: RegisterTeacherDto) {
        try {
            const existingUser = await this.prismaUsers.user.findUnique({
                where: { email: registerTeacherDto.email },
            });

            if (existingUser) {
                throw new ConflictException('Email already registered');
            }

            const hashedPassword = bcrypt.hashSync(registerTeacherDto.password, 10);

            const user = await this.prismaUsers.user.create({
                data: {
                    name: registerTeacherDto.name,
                    email: registerTeacherDto.email,
                    password: hashedPassword,
                    phone: registerTeacherDto.phone,
                    age: registerTeacherDto.age,
                    roleId: 2, // 2 = TEACHER
                },
            });

            // Create UserReference and TeacherProfile in profiles DB
            await this.prismaProfiles.userReference.create({
                data: {
                    id: user.id,
                    name: user.name,
                    email: user.email,
                    roleId: user.roleId,
                    status: user.status,
                    teacherProfile: {
                        create: {
                            specialityId: registerTeacherDto.specialityId,
                            careerId: registerTeacherDto.careerId,
                        },
                    },
                },
            });

            // Remove password from response
            const { password, ...userWithoutPassword } = user;
            return {
                message: 'Teacher registered successfully',
                user: userWithoutPassword,
            };
        } catch (error) {
            this.handleDBErrors(error);
        }
    }

    async login(loginDto: LoginDto) {
        const { email, password } = loginDto;

        const user = await this.prismaUsers.user.findUnique({
            where: { email },
            include: { role: true },
        });

        if (!user) {
            throw new UnauthorizedException('Credentials are not valid');
        }

        if (!bcrypt.compareSync(password, user.password)) {
            throw new UnauthorizedException('Credentials are not valid');
        }

        if (user.status !== 'active') {
            throw new UnauthorizedException('User is inactive');
        }

        const roleName = user.role.name;

        const accessToken = this.getJwtToken(
            { id: user.id, role: roleName },
            { expiresIn: '2d' },
        );

        const refreshToken = this.getJwtToken(
            { id: user.id },
            { expiresIn: '7d' },
        );

        return {
            userId: user.id,
            email: user.email,
            name: user.name,
            roleName,
            accessToken,
            refreshToken,
        };
    }

    private getJwtToken(payload: JwtPayload, options?: { expiresIn: string }) {
        const token = this.jwtService.sign(payload, {
            expiresIn: options?.expiresIn || '2d',
        } as any);
        return token;
    }

    private handleDBErrors(error: any): never {
        if (error.code === '23505') {
            throw new ConflictException('Resource already exists');
        }

        if (error instanceof ConflictException) {
            throw error;
        }

        console.error(error);
        throw new InternalServerErrorException('Unexpected error, check logs');
    }
}
