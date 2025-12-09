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
import { CycleService } from './cycle.service';
import { CreateCycleDto } from './dto/create-cycle.dto';
import { UpdateCycleDto } from './dto/update-cycle.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('Cycle')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('cycle')
export class CycleController {
    constructor(private readonly cycleService: CycleService) { }

    @Post()
    @ApiOperation({ summary: 'Create a new cycle' })
    create(@Body() createCycleDto: CreateCycleDto) {
        return this.cycleService.create(createCycleDto);
    }

    @Get()
    @ApiOperation({ summary: 'Get all cycles' })
    findAll() {
        return this.cycleService.findAll();
    }

    @Get('active')
    @ApiOperation({ summary: 'Get the active cycle' })
    findActive() {
        return this.cycleService.findActive();
    }

    @Get(':id')
    @ApiOperation({ summary: 'Get a cycle by ID' })
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.cycleService.findOne(id);
    }

    @Patch(':id')
    @ApiOperation({ summary: 'Update a cycle' })
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() updateCycleDto: UpdateCycleDto,
    ) {
        return this.cycleService.update(id, updateCycleDto);
    }

    @Delete(':id')
    @ApiOperation({ summary: 'Delete a cycle' })
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.cycleService.remove(id);
    }
}
