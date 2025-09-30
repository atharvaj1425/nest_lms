import { Controller, UseGuards, Request } from '@nestjs/common';
import { UserService } from './user.service';
import { Body, Get, Param, Post, Put, Delete } from '@nestjs/common';
import { AuthGuard } from 'src/auth/auth.gaurd';
import { RolesGuard } from 'src/auth/roles.gaurd';
import { Roles } from 'src/auth/roles.decorators';
import { Role } from './user.types';

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @UseGuards(AuthGuard, RolesGuard)
    @Roles(Role.STUDENT)
    @Get('profile')
    async getProfile(@Request() req) {
        const userId = req.user.sub; // Assuming JWT contains user ID in 'sub' claim
        return this.userService.findUserById(userId);
    }

    @UseGuards(AuthGuard, RolesGuard)
    @Roles(Role.ADMIN)
    @Get('admin-profile') 
    async getAdminProfile() {
        return { message: "This is an admin protected route" };
    }
}
