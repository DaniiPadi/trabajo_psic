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
} from '@nestjs/swagger';
import { CareerService } from './career.service';
import { CreateCareerDto } from './dto/create-career.dto';
import { UpdateCareerDto } from './dto/update-career.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Career')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('career')
export class CareerController {
    constructor(private readonly careerService: CareerService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new career' })
    @ApiResponse({ status: 201, description: 'Career created successfully' })
    create(@Body() createCareerDto: CreateCareerDto) {
        return this.careerService.create(createCareerDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all careers' })
    @ApiResponse({ status: 200, description: 'List of all careers' })
    findAll() {
        return this.careerService.findAll();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a career by ID' })
    @ApiResponse({ status: 200, description: 'Career found' })
    @ApiResponse({ status: 404, description: 'Career not found' })
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.careerService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update a career' })
    @ApiResponse({ status: 200, description: 'Career updated successfully' })
    @ApiResponse({ status: 404, description: 'Career not found' })
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateCareerDto: UpdateCareerDto,
    ) {
        return this.careerService.update(id, updateCareerDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a career' })
    @ApiResponse({ status: 200, description: 'Career deleted successfully' })
    @ApiResponse({ status: 404, description: 'Career not found' })
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.careerService.remove(id);
    }
}
