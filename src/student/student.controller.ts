import {
    Controller,
    Get,
    Body,
    Patch,
    Param,
    Delete,
    Query,
    ParseIntPipe,
    UseGuards,
} from '@nestjs/common';
import {
    ApiTags,
    ApiOperation,
    ApiResponse,
    ApiBearerAuth,
    ApiParam,
} from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';
import { StudentService } from './student.service';
import { UpdateStudentDto } from './dto/update-student.dto';
import { PaginationDto } from '../pagination/pagination.dto';

/**
 * Controlador para gestionar estudiantes
 * Todos los endpoints requieren autenticación JWT
 */
@ApiTags('Students') // Agrupa endpoints en Swagger
@ApiBearerAuth() // Indica que requiere token JWT
@UseGuards(AuthGuard()) // Protege todas las rutas con JWT
@Controller('students')
export class StudentController {
    constructor(private readonly studentService: StudentService) { }

    /**
     * GET /students - Lista todos los estudiantes con paginación
     * Query params: page, limit
     */
    @Get()
    @ApiOperation({ summary: 'Get all students with pagination' })
    @ApiResponse({ status: 200, description: 'Students retrieved successfully' })
    findAll(@Query() paginationDto: PaginationDto) {
        return this.studentService.findAll(paginationDto);
    }

    /**
     * GET /students/:id - Obtiene un estudiante específico
     * Incluye usuario, carrera y materias inscritas
     */
    @Get(':id')
    @ApiOperation({ summary: 'Get student by ID' })
    @ApiParam({ name: 'id', description: 'Student ID' })
    @ApiResponse({ status: 200, description: 'Student found' })
    @ApiResponse({ status: 404, description: 'Student not found' })
    findOne(@Param('id', ParseIntPipe) id: number) { // ParseIntPipe convierte string a número
        return this.studentService.findOne(id);
    }

    /**
     * PATCH /students/:id - Actualiza el ciclo actual del estudiante
     */
    @Patch(':id')
    @ApiOperation({ summary: 'Update student profile' })
    @ApiParam({ name: 'id', description: 'Student ID' })
    @ApiResponse({ status: 200, description: 'Student updated successfully' })
    @ApiResponse({ status: 404, description: 'Student not found' })
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateStudentDto: UpdateStudentDto,
    ) {
        return this.studentService.update(id, updateStudentDto);
    }

    /**
     * DELETE /students/:id - Elimina un estudiante
     */
    @Delete(':id')
    @ApiOperation({ summary: 'Delete student' })
    @ApiParam({ name: 'id', description: 'Student ID' })
    @ApiResponse({ status: 200, description: 'Student deleted successfully' })
    @ApiResponse({ status: 404, description: 'Student not found' })
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.studentService.remove(id);
    }
}
