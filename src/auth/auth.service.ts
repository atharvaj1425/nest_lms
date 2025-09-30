import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterDto } from './dto/registerUser.dto';
import { loginDto } from './dto/loginUser.dto';
import { JwtService } from '@nestjs/jwt';
import bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(private readonly userService: UserService, private readonly jwtService: JwtService) {}

    async registerUser(registerUserDTO: RegisterDto) {
        console.log(registerUserDTO);
        const hash = await bcrypt.hash(registerUserDTO.password, 10);
        const user = await this.userService.createUser({ ...registerUserDTO, password: hash }); // ... spread operator means to copy all
        // properties of registerUserDTO into the new object being created here
        const payload = { sub: user._id, email: user.email, role: user.role }; // sub is subject, a standard claim in JWT
        const token = await this.jwtService.signAsync(payload);
        return token;
    }

    async loginService(loginUserDTO: loginDto) {
        const user = await this.userService.findUser({ ...loginUserDTO});
        const payload = { sub: user._id, email: user.email, role: user.role }; 
        const token = await this.jwtService.signAsync(payload);
        return token;
    }
}
