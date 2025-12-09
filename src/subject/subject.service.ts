import {
    Injectable,
    NotFoundException,
    ConflictException,
    InternalServerErrorException,
} from '@nestjs/common';
import { PrismaAcademicService } from '../prisma/prisma-academic.service';
import { CreateSubjectDto } from './dto/create-subject.dto';
import { UpdateSubjectDto } from './dto/update-subject.dto';

@Injectable()
export class SubjectService {
    constructor(private readonly prismaAcademic: PrismaAcademicService) { }

    async create(createSubjectDto: CreateSubjectDto) {
        try {
            const subject = await this.prismaAcademic.subject.create({
                data: createSubjectDto,
                include: {
                    career: true,
                    cycle: true,
                },
            });
            return subject;
        } catch (error) {
            this.handleDBErrors(error);
        }
    }

    async findAll() {
        return await this.prismaAcademic.subject.findMany({
            include: {
                career: true,
                cycle: true,
            },
            orderBy: [{ careerId: 'asc' }, { cicleNumber: 'asc' }],
        });
    }

    async findOne(id: number) {
        const subject = await this.prismaAcademic.subject.findUnique({
            where: { id },
            include: {
                career: true,
                cycle: true,
            },
        });

        if (!subject) {
            throw new NotFoundException(`Subject with ID ${id} not found`);
        }

        return subject;
    }

    async findByCareer(careerId: number) {
        return await this.prismaAcademic.subject.findMany({
            where: { careerId },
            include: {
                career: true,
                cycle: true,
            },
            orderBy: { cicleNumber: 'asc' },
        });
    }

    async update(id: number, updateSubjectDto: UpdateSubjectDto) {
        await this.findOne(id);

        try {
            return await this.prismaAcademic.subject.update({
                where: { id },
                data: updateSubjectDto,
                include: {
                    career: true,
                    cycle: true,
                },
            });
        } catch (error) {
            this.handleDBErrors(error);
        }
    }

    async remove(id: number) {
        await this.findOne(id);

        try {
            await this.prismaAcademic.subject.delete({
                where: { id },
            });
            return { message: `Subject with ID ${id} deleted successfully` };
        } catch (error) {
            this.handleDBErrors(error);
        }
    }

    private handleDBErrors(error: any): never {
        if (error.code === '23505') {
            throw new ConflictException('Subject already exists for this career and cycle');
        }

        if (error.code === '23503') {
            throw new ConflictException('Career or Cycle not found');
        }

        console.error(error);
        throw new InternalServerErrorException('Unexpected error, check logs');
    }
}
