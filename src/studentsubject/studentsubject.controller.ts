import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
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
import { StudentSubjectService } from './studentsubject.service';
import { CreateStudentSubjectDto } from './dto/create-studentsubject.dto';
import { UpdateGradeDto } from './dto/update-grade.dto';
import { UpdateStatusDto } from './dto/update-status.dto';

@ApiTags('Student Subjects')
@ApiBearerAuth()
@UseGuards(AuthGuard())
@Controller('student-subjects')
export class StudentSubjectController {
    constructor(private readonly studentSubjectService: StudentSubjectService) { }

    @Post()
    @ApiOperation({ summary: 'Enroll student in subject' })
    @ApiResponse({ status: 201, description: 'Student enrolled successfully' })
    @ApiResponse({ status: 409, description: 'Student already enrolled in this subject' })
    create(@Body() createStudentSubjectDto: CreateStudentSubjectDto) {
        return this.studentSubjectService.create(createStudentSubjectDto);
    }

    @Get('student/:studentProfileId')
    @ApiOperation({ summary: 'Get all subjects for a student' })
    @ApiParam({ name: 'studentProfileId', description: 'Student Profile ID' })
    @ApiResponse({ status: 200, description: 'Subjects retrieved successfully' })
    findByStudent(@Param('studentProfileId', ParseIntPipe) studentProfileId: number) {
        return this.studentSubjectService.findByStudent(studentProfileId);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get enrollment by ID' })
    @ApiParam({ name: 'id', description: 'Enrollment ID' })
    @ApiResponse({ status: 200, description: 'Enrollment found' })
    @ApiResponse({ status: 404, description: 'Enrollment not found' })
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.studentSubjectService.findOne(id);
    }

    @Patch(':id/grade')
    @ApiOperation({ summary: 'Update student grade' })
    @ApiParam({ name: 'id', description: 'Enrollment ID' })
    @ApiResponse({ status: 200, description: 'Grade updated successfully' })
    @ApiResponse({ status: 404, description: 'Enrollment not found' })
    updateGrade(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateGradeDto: UpdateGradeDto,
    ) {
        return this.studentSubjectService.updateGrade(id, updateGradeDto);
    }

    @Patch(':id/status')
    @ApiOperation({ summary: 'Update enrollment status' })
    @ApiParam({ name: 'id', description: 'Enrollment ID' })
    @ApiResponse({ status: 200, description: 'Status updated successfully' })
    @ApiResponse({ status: 404, description: 'Enrollment not found' })
    updateStatus(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateStatusDto: UpdateStatusDto,
    ) {
        return this.studentSubjectService.updateStatus(id, updateStatusDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete enrollment' })
    @ApiParam({ name: 'id', description: 'Enrollment ID' })
    @ApiResponse({ status: 200, description: 'Enrollment deleted successfully' })
    @ApiResponse({ status: 404, description: 'Enrollment not found' })
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.studentSubjectService.remove(id);
    }
}
