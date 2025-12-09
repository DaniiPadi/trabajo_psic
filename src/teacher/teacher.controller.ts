import {
    Controller,
    Get,
    Body,
    Patch,
    Param,
    Delete,
    Post,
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
import { TeacherService } from './teacher.service';
import { UpdateTeacherDto } from './dto/update-teacher.dto';
import { AssignSubjectDto } from './dto/assign-subject.dto';
import { PaginationDto } from '../pagination/pagination.dto';

@ApiTags('Teachers')
@ApiBearerAuth()
@UseGuards(AuthGuard())
@Controller('teachers')
export class TeacherController {
    constructor(private readonly teacherService: TeacherService) { }

    @Get()
    @ApiOperation({ summary: 'Get all teachers with pagination' })
    @ApiResponse({ status: 200, description: 'Teachers retrieved successfully' })
    findAll(@Query() paginationDto: PaginationDto) {
        return this.teacherService.findAll(paginationDto);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get teacher by ID' })
    @ApiParam({ name: 'id', description: 'Teacher ID' })
    @ApiResponse({ status: 200, description: 'Teacher found' })
    @ApiResponse({ status: 404, description: 'Teacher not found' })
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.teacherService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update teacher profile' })
    @ApiParam({ name: 'id', description: 'Teacher ID' })
    @ApiResponse({ status: 200, description: 'Teacher updated successfully' })
    @ApiResponse({ status: 404, description: 'Teacher not found' })
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateTeacherDto: UpdateTeacherDto,
    ) {
        return this.teacherService.update(id, updateTeacherDto);
    }

    @Post(':id/subjects')
    @ApiOperation({ summary: 'Assign subject to teacher' })
    @ApiParam({ name: 'id', description: 'Teacher ID' })
    @ApiResponse({ status: 201, description: 'Subject assigned successfully' })
    @ApiResponse({ status: 404, description: 'Teacher not found' })
    @ApiResponse({ status: 409, description: 'Subject already assigned' })
    assignSubject(
        @Param('id', ParseIntPipe) id: number,
        @Body() assignSubjectDto: AssignSubjectDto,
    ) {
        return this.teacherService.assignSubject(id, assignSubjectDto);
    }

    @Delete(':id/subjects/:subjectId')
    @ApiOperation({ summary: 'Remove subject assignment from teacher' })
    @ApiParam({ name: 'id', description: 'Teacher ID' })
    @ApiParam({ name: 'subjectId', description: 'Subject ID' })
    @ApiResponse({ status: 200, description: 'Subject assignment removed successfully' })
    @ApiResponse({ status: 404, description: 'Teacher or assignment not found' })
    removeSubjectAssignment(
        @Param('id', ParseIntPipe) id: number,
        @Param('subjectId', ParseIntPipe) subjectId: number,
    ) {
        return this.teacherService.removeSubjectAssignment(id, subjectId);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete teacher' })
    @ApiParam({ name: 'id', description: 'Teacher ID' })
    @ApiResponse({ status: 200, description: 'Teacher deleted successfully' })
    @ApiResponse({ status: 404, description: 'Teacher not found' })
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.teacherService.remove(id);
    }
}
