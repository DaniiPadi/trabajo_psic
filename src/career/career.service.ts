import {
    Injectable,
    NotFoundException,
    ConflictException,
    InternalServerErrorException,
} from '@nestjs/common';
import { PrismaAcademicService } from '../prisma/prisma-academic.service';
import { CreateCareerDto } from './dto/create-career.dto';
import { UpdateCareerDto } from './dto/update-career.dto';

@Injectable()
export class CareerService {
    constructor(private readonly prismaAcademic: PrismaAcademicService) { }

    async create(createCareerDto: CreateCareerDto) {
        try {
            const career = await this.prismaAcademic.career.create({
                data: createCareerDto,
            });
            return career;
        } catch (error) {
            this.handleDBErrors(error);
        }
    }

    async findAll() {
        const careers = await this.prismaAcademic.career.findMany({
            orderBy: { name: 'asc' },
        });
        return careers;
    }

    async findOne(id: number) {
        const career = await this.prismaAcademic.career.findUnique({
            where: { id },
            include: {
                subjects: {
                    orderBy: { cicleNumber: 'asc' },
                },
            },
        });

        if (!career) {
            throw new NotFoundException(`Career with ID ${id} not found`);
        }

        return career;
    }

    async update(id: number, updateCareerDto: UpdateCareerDto) {
        await this.findOne(id); // Verify exists

        try {
            const career = await this.prismaAcademic.career.update({
                where: { id },
                data: updateCareerDto,
            });
            return career;
        } catch (error) {
            this.handleDBErrors(error);
        }
    }

    async remove(id: number) {
        await this.findOne(id); // Verify exists

        try {
            await this.prismaAcademic.career.delete({
                where: { id },
            });
            return { message: `Career with ID ${id} deleted successfully` };
        } catch (error) {
            this.handleDBErrors(error);
        }
    }

    private handleDBErrors(error: any): never {
        if (error.code === '23505') {
            throw new ConflictException('Career name already exists');
        }

        if (error.code === '23503') {
            throw new ConflictException(
                'Cannot delete career with related subjects',
            );
        }

        console.error(error);
        throw new InternalServerErrorException('Unexpected error, check logs');
    }
}
