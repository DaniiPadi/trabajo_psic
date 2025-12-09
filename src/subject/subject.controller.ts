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
    Query,
} from '@nestjs/common';
import {
    ApiTags,
    ApiOperation,
    ApiResponse,
    ApiBearerAuth,
    ApiQuery,
} from '@nestjs/swagger';
import { SubjectService } from './subject.service';
import { CreateSubjectDto } from './dto/create-subject.dto';
import { UpdateSubjectDto } from './dto/update-subject.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Subject')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('subject')
export class SubjectController {
    constructor(private readonly subjectService: SubjectService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new subject' })
    create(@Body() createSubjectDto: CreateSubjectDto) {
        return this.subjectService.create(createSubjectDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all subjects or filter by career' })
    @ApiQuery({ name: 'careerId', required: false, type: Number })
    findAll(@Query('careerId') careerId?: string) {
        if (careerId) {
            return this.subjectService.findByCareer(parseInt(careerId));
        }
        return this.subjectService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a subject by ID' })
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.subjectService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update a subject' })
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateSubjectDto: UpdateSubjectDto,
    ) {
        return this.subjectService.update(id, updateSubjectDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a subject' })
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.subjectService.remove(id);
    }
}
