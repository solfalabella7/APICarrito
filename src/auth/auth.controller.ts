import { Body, Controller, Get, Post, UseGuards, Request } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { AuthGuard } from './guards/auth.guard';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';

@ApiTags('Auth')
@Controller('auth')
export class AuthController {

    constructor(private readonly authService: AuthService) {}

    @Post('/login')
    login( @Body() loginDto: LoginDto ) {
        return this.authService.login(loginDto);
    }

    @Post('register')
    register( @Body() registerDto: RegisterDto ) {
        return this.authService.register(registerDto);
    }

    @UseGuards(AuthGuard)
    @ApiBearerAuth('access-token')
    @Get('profile')
    getProfile(@Request() req) {
        return req.user;
    }
}
