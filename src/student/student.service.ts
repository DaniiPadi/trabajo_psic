import {
    Injectable,
    NotFoundException,
    InternalServerErrorException,
} from '@nestjs/common';
import { PrismaProfilesService } from '../prisma/prisma-profiles.service';
import { UpdateStudentDto } from './dto/update-student.dto';
import { PaginationDto } from '../pagination/pagination.dto';

/**
 * Servicio para gestionar perfiles de estudiantes
 * Usa la base de datos de perfiles (PrismaProfilesService)
 */
@Injectable()
export class StudentService {
    constructor(private readonly prismaProfiles: PrismaProfilesService) { }

    /**
     * Obtiene todos los estudiantes con paginación
     * @param paginationDto - Parámetros de paginación (page, limit)
     * @returns Lista de estudiantes con metadata de paginación
     */
    async findAll(paginationDto: PaginationDto) {
        const { page = 1, limit = 10 } = paginationDto;
        const skip = (page - 1) * limit; // Calcula cuántos registros saltar

        // Ejecuta ambas consultas en paralelo para mejor rendimiento
        const [students, total] = await Promise.all([
            // Obtiene los estudiantes de la página actual
            this.prismaProfiles.studentProfile.findMany({
                skip, // Salta los registros de páginas anteriores
                take: limit, // Toma solo la cantidad especificada
                include: {
                    user: true, // Incluye datos del usuario
                    career: true, // Incluye datos de la carrera
                },
                orderBy: { createdAt: 'desc' }, // Más recientes primero
            }),
            // Cuenta el total de estudiantes para calcular páginas
            this.prismaProfiles.studentProfile.count(),
        ]);

        // Retorna los datos con metadata de paginación
        return {
            data: students,
            meta: {
                total, // Total de registros
                page, // Página actual
                limit, // Elementos por página
                totalPages: Math.ceil(total / limit), // Total de páginas
            },
        };
    }

    /**
     * Busca un estudiante por su ID
     * @param id - ID del perfil de estudiante
     * @returns Estudiante con todas sus relaciones
     * @throws NotFoundException si no existe
     */
    async findOne(id: number) {
        const student = await this.prismaProfiles.studentProfile.findUnique({
            where: { id },
            include: {
                user: true, // Datos del usuario
                career: true, // Datos de la carrera
                studentSubjects: { // Materias inscritas
                    include: {
                        subject: true, // Detalles de cada materia
                    },
                    orderBy: { enrolledAt: 'desc' }, // Más recientes primero
                },
            },
        });

        // Si no existe, lanza excepción
        if (!student) {
            throw new NotFoundException(`Student with ID ${id} not found`);
        }

        return student;
    }

    /**
     * Actualiza el ciclo actual de un estudiante
     * @param id - ID del estudiante
     * @param updateStudentDto - Datos a actualizar
     * @returns Estudiante actualizado
     */
    async update(id: number, updateStudentDto: UpdateStudentDto) {
        await this.findOne(id); // Verifica que existe

        try {
            const student = await this.prismaProfiles.studentProfile.update({
                where: { id },
                data: updateStudentDto,
                include: {
                    user: true,
                    career: true,
                },
            });

            return student;
        } catch (error) {
            console.error(error);
            throw new InternalServerErrorException('Error updating student');
        }
    }

    /**
     * Elimina un estudiante
     * @param id - ID del estudiante
     * @returns Mensaje de confirmación
     */
    async remove(id: number) {
        await this.findOne(id); // Verifica que existe

        try {
            // Elimina el perfil (las materias se eliminan en cascada)
            await this.prismaProfiles.studentProfile.delete({
                where: { id },
            });

            return {
                message: `Student with ID ${id} deleted successfully`,
            };
        } catch (error) {
            console.error(error);
            throw new InternalServerErrorException('Error deleting student');
        }
    }
}
