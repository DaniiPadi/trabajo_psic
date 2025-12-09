import {
    Injectable,
    NotFoundException,
    ConflictException,
    InternalServerErrorException,
} from '@nestjs/common';
import { PrismaAcademicService } from '../prisma/prisma-academic.service';
import { CreateCycleDto } from './dto/create-cycle.dto';
import { UpdateCycleDto } from './dto/update-cycle.dto';

@Injectable()
export class CycleService {
    constructor(private readonly prismaAcademic: PrismaAcademicService) { }

    async create(createCycleDto: CreateCycleDto) {
        try {
            const cycle = await this.prismaAcademic.cycle.create({
                data: {
                    ...createCycleDto,
                    startDate: new Date(createCycleDto.startDate),
                    endDate: new Date(createCycleDto.endDate),
                },
            });
            return cycle;
        } catch (error) {
            this.handleDBErrors(error);
        }
    }

    async findAll() {
        return await this.prismaAcademic.cycle.findMany({
            orderBy: [{ year: 'desc' }, { period: 'desc' }],
        });
    }

    async findOne(id: number) {
        const cycle = await this.prismaAcademic.cycle.findUnique({
            where: { id },
            include: {
                subjects: {
                    include: {
                        career: true,
                    },
                },
            },
        });

        if (!cycle) {
            throw new NotFoundException(`Cycle with ID ${id} not found`);
        }

        return cycle;
    }

    async findActive() {
        return await this.prismaAcademic.cycle.findFirst({
            where: { isActive: true },
            include: {
                subjects: true,
            },
        });
    }

    async update(id: number, updateCycleDto: UpdateCycleDto) {
        await this.findOne(id);

        try {
            const data: any = { ...updateCycleDto };
            if (updateCycleDto.startDate) {
                data.startDate = new Date(updateCycleDto.startDate);
            }
            if (updateCycleDto.endDate) {
                data.endDate = new Date(updateCycleDto.endDate);
            }

            return await this.prismaAcademic.cycle.update({
                where: { id },
                data,
            });
        } catch (error) {
            this.handleDBErrors(error);
        }
    }

    async remove(id: number) {
        await this.findOne(id);

        try {
            await this.prismaAcademic.cycle.delete({
                where: { id },
            });
            return { message: `Cycle with ID ${id} deleted successfully` };
        } catch (error) {
            this.handleDBErrors(error);
        }
    }

    private handleDBErrors(error: any): never {
        if (error.code === '23505') {
            throw new ConflictException('Cycle already exists for this year and period');
        }

        console.error(error);
        throw new InternalServerErrorException('Unexpected error, check logs');
    }
}
