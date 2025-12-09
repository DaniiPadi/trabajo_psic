import {
    Injectable,
    NotFoundException,
    ConflictException,
    InternalServerErrorException,
} from '@nestjs/common';
import { PrismaProfilesService } from '../prisma/prisma-profiles.service';
import { CreateStudentSubjectDto } from './dto/create-studentsubject.dto';
import { UpdateGradeDto } from './dto/update-grade.dto';
import { UpdateStatusDto } from './dto/update-status.dto';

@Injectable()
export class StudentSubjectService {
    constructor(private readonly prismaProfiles: PrismaProfilesService) { }

    async create(createStudentSubjectDto: CreateStudentSubjectDto) {
        // Check if enrollment already exists
        const existingEnrollment = await this.prismaProfiles.studentSubject.findFirst({
            where: {
                studentProfileId: createStudentSubjectDto.studentProfileId,
                subjectId: createStudentSubjectDto.subjectId,
            },
        });

        if (existingEnrollment) {
            throw new ConflictException(
                'Student is already enrolled in this subject',
            );
        }

        try {
            const enrollment = await this.prismaProfiles.studentSubject.create({
                data: createStudentSubjectDto,
                include: {
                    studentProfile: {
                        include: {
                            user: true,
                        },
                    },
                    subject: true,
                },
            });

            return {
                message: 'Student enrolled successfully',
                enrollment,
            };
        } catch (error) {
            this.handleDBErrors(error);
        }
    }

    async findByStudent(studentProfileId: number) {
        const enrollments = await this.prismaProfiles.studentSubject.findMany({
            where: { studentProfileId },
            include: {
                subject: true,
            },
            orderBy: { enrolledAt: 'desc' },
        });

        return enrollments;
    }

    async findOne(id: number) {
        const enrollment = await this.prismaProfiles.studentSubject.findUnique({
            where: { id },
            include: {
                studentProfile: {
                    include: {
                        user: true,
                        career: true,
                    },
                },
                subject: true,
            },
        });

        if (!enrollment) {
            throw new NotFoundException(`Enrollment with ID ${id} not found`);
        }

        return enrollment;
    }

    async updateGrade(id: number, updateGradeDto: UpdateGradeDto) {
        await this.findOne(id); // Verify exists

        try {
            const enrollment = await this.prismaProfiles.studentSubject.update({
                where: { id },
                data: {
                    grade: updateGradeDto.grade,
                },
                include: {
                    studentProfile: {
                        include: {
                            user: true,
                        },
                    },
                    subject: true,
                },
            });

            return {
                message: 'Grade updated successfully',
                enrollment,
            };
        } catch (error) {
            console.error(error);
            throw new InternalServerErrorException('Error updating grade');
        }
    }

    async updateStatus(id: number, updateStatusDto: UpdateStatusDto) {
        await this.findOne(id); // Verify exists

        try {
            const enrollment = await this.prismaProfiles.studentSubject.update({
                where: { id },
                data: {
                    status: updateStatusDto.status,
                },
                include: {
                    studentProfile: {
                        include: {
                            user: true,
                        },
                    },
                    subject: true,
                },
            });

            return {
                message: 'Status updated successfully',
                enrollment,
            };
        } catch (error) {
            console.error(error);
            throw new InternalServerErrorException('Error updating status');
        }
    }

    async remove(id: number) {
        await this.findOne(id); // Verify exists

        try {
            await this.prismaProfiles.studentSubject.delete({
                where: { id },
            });

            return {
                message: `Enrollment with ID ${id} deleted successfully`,
            };
        } catch (error) {
            console.error(error);
            throw new InternalServerErrorException('Error deleting enrollment');
        }
    }

    private handleDBErrors(error: any): never {
        if (error.code === '23505') {
            throw new ConflictException('Student already enrolled in this subject');
        }

        if (error.code === '23503') {
            throw new ConflictException('Invalid student or subject ID');
        }

        console.error(error);
        throw new InternalServerErrorException('Unexpected error, check logs');
    }
}
