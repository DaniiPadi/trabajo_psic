import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterStudentDto } from './dto/register-student.dto';
import { RegisterTeacherDto } from './dto/register-teacher.dto';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('register/student')
    @ApiOperation({ summary: 'Register a new student' })
    @ApiResponse({ status: 201, description: 'Student registered successfully' })
    @ApiResponse({ status: 409, description: 'Email already registered' })
    async registerStudent(@Body() registerStudentDto: RegisterStudentDto) {
        return this.authService.registerStudent(registerStudentDto);
    }

    @Post('register/teacher')
    @ApiOperation({ summary: 'Register a new teacher' })
    @ApiResponse({ status: 201, description: 'Teacher registered successfully' })
    @ApiResponse({ status: 409, description: 'Email already registered' })
    async registerTeacher(@Body() registerTeacherDto: RegisterTeacherDto) {
        return this.authService.registerTeacher(registerTeacherDto);
    }

    @HttpCode(HttpStatus.OK)
    @Post('login')
    @ApiOperation({ summary: 'Login user' })
    @ApiResponse({ status: 200, description: 'Login successful' })
    @ApiResponse({ status: 401, description: 'Invalid credentials' })
    async login(@Body() loginDto: LoginDto) {
        return this.authService.login(loginDto);
    }
}
