import {
    Injectable,
    NotFoundException,
    ConflictException,
    InternalServerErrorException,
} from '@nestjs/common';
import { PrismaAcademicService } from '../prisma/prisma-academic.service';
import { CreateSpecialityDto } from './dto/create-speciality.dto';
import { UpdateSpecialityDto } from './dto/update-speciality.dto';

@Injectable()
export class SpecialityService {
    constructor(private readonly prismaAcademic: PrismaAcademicService) { }

    async create(createSpecialityDto: CreateSpecialityDto) {
        try {
            const speciality = await this.prismaAcademic.speciality.create({
                data: createSpecialityDto,
            });
            return speciality;
        } catch (error) {
            this.handleDBErrors(error);
        }
    }

    async findAll() {
        return await this.prismaAcademic.speciality.findMany({
            orderBy: { name: 'asc' },
        });
    }

    async findOne(id: number) {
        const speciality = await this.prismaAcademic.speciality.findUnique({
            where: { id },
        });

        if (!speciality) {
            throw new NotFoundException(`Speciality with ID ${id} not found`);
        }

        return speciality;
    }

    async update(id: number, updateSpecialityDto: UpdateSpecialityDto) {
        await this.findOne(id);

        try {
            return await this.prismaAcademic.speciality.update({
                where: { id },
                data: updateSpecialityDto,
            });
        } catch (error) {
            this.handleDBErrors(error);
        }
    }

    async remove(id: number) {
        await this.findOne(id);

        try {
            await this.prismaAcademic.speciality.delete({
                where: { id },
            });
            return { message: `Speciality with ID ${id} deleted successfully` };
        } catch (error) {
            this.handleDBErrors(error);
        }
    }

    private handleDBErrors(error: any): never {
        if (error.code === '23505') {
            throw new ConflictException('Speciality name already exists');
        }

        console.error(error);
        throw new InternalServerErrorException('Unexpected error, check logs');
    }
}
