import {
    Injectable,
    NotFoundException,
    ConflictException,
    InternalServerErrorException,
} from '@nestjs/common';
import { PrismaProfilesService } from '../prisma/prisma-profiles.service';
import { UpdateTeacherDto } from './dto/update-teacher.dto';
import { AssignSubjectDto } from './dto/assign-subject.dto';
import { PaginationDto } from '../pagination/pagination.dto';

@Injectable()
export class TeacherService {
    constructor(private readonly prismaProfiles: PrismaProfilesService) { }

    async findAll(paginationDto: PaginationDto) {
        const { page = 1, limit = 10 } = paginationDto;
        const skip = (page - 1) * limit;

        const [teachers, total] = await Promise.all([
            this.prismaProfiles.teacherProfile.findMany({
                skip,
                take: limit,
                include: {
                    user: true,
                    speciality: true,
                    career: true,
                    subjects: {
                        include: {
                            subject: true,
                        },
                    },
                },
                orderBy: { createdAt: 'desc' },
            }),
            this.prismaProfiles.teacherProfile.count(),
        ]);

        return {
            data: teachers,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit),
            },
        };
    }

    async findOne(id: number) {
        const teacher = await this.prismaProfiles.teacherProfile.findUnique({
            where: { id },
            include: {
                user: true,
                speciality: true,
                career: true,
                subjects: {
                    include: {
                        subject: true,
                    },
                    orderBy: { assignedAt: 'desc' },
                },
            },
        });

        if (!teacher) {
            throw new NotFoundException(`Teacher with ID ${id} not found`);
        }

        return teacher;
    }

    async update(id: number, updateTeacherDto: UpdateTeacherDto) {
        await this.findOne(id); // Verify exists

        try {
            const teacher = await this.prismaProfiles.teacherProfile.update({
                where: { id },
                data: updateTeacherDto,
                include: {
                    user: true,
                    speciality: true,
                    career: true,
                },
            });

            return teacher;
        } catch (error) {
            this.handleDBErrors(error);
        }
    }

    async assignSubject(id: number, assignSubjectDto: AssignSubjectDto) {
        await this.findOne(id); // Verify teacher exists

        try {
            const assignment = await this.prismaProfiles.subjectAssignment.create({
                data: {
                    teacherProfileId: id,
                    subjectId: assignSubjectDto.subjectId,
                },
                include: {
                    subject: true,
                    teacherProfile: {
                        include: {
                            user: true,
                        },
                    },
                },
            });

            return {
                message: 'Subject assigned successfully',
                assignment,
            };
        } catch (error) {
            this.handleDBErrors(error);
        }
    }

    async removeSubjectAssignment(teacherId: number, subjectId: number) {
        await this.findOne(teacherId); // Verify teacher exists

        const assignment = await this.prismaProfiles.subjectAssignment.findFirst({
            where: {
                teacherProfileId: teacherId,
                subjectId: subjectId,
            },
        });

        if (!assignment) {
            throw new NotFoundException(
                `Subject assignment not found for teacher ${teacherId} and subject ${subjectId}`,
            );
        }

        try {
            await this.prismaProfiles.subjectAssignment.delete({
                where: { id: assignment.id },
            });

            return {
                message: 'Subject assignment removed successfully',
            };
        } catch (error) {
            console.error(error);
            throw new InternalServerErrorException('Error removing subject assignment');
        }
    }

    async remove(id: number) {
        await this.findOne(id); // Verify exists

        try {
            await this.prismaProfiles.teacherProfile.delete({
                where: { id },
            });

            return {
                message: `Teacher with ID ${id} deleted successfully`,
            };
        } catch (error) {
            console.error(error);
            throw new InternalServerErrorException('Error deleting teacher');
        }
    }

    private handleDBErrors(error: any): never {
        if (error.code === '23505') {
            throw new ConflictException('Subject already assigned to this teacher');
        }

        if (error.code === '23503') {
            throw new ConflictException('Invalid speciality, career, or subject ID');
        }

        console.error(error);
        throw new InternalServerErrorException('Unexpected error, check logs');
    }
}
