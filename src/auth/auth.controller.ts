import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/registerUser.dto';
import { loginDto } from './dto/loginUser.dto';
import { JwtService } from '@nestjs/jwt';
import { User } from 'src/user/schemas/user.schema';

@Controller('auth') // /auth
export class AuthController {
    constructor(private readonly authService: AuthService, private readonly jwtService: JwtService) {}

    @Post('register')  // /auth/register 
    async register(@Body() registerUserDTO: RegisterDto) {
        const token = await this.authService.registerUser(registerUserDTO);
        return { access_token: token };
    }

    @Post('login')
    async login(@Body() loginUserDTO: loginDto) {
        const token = await this.authService.loginService(loginUserDTO);
        return { access_token: token };
    }

    
}
