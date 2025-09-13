import {Body, Controller, Post, Req, UseGuards} from '@nestjs/common';
import {AuthService} from './auth.service';

import {JwtAuthGuard} from "./guards/jwt-auth.guard";
import {Roles} from "./decorators/roles.decorators";
import {UserRole} from "../shared-entities-and-services/user-entity";
import {SignupDto} from "./dto/create-auth.dto";


@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) {
    }

    @UseGuards(JwtAuthGuard)
    @Roles(UserRole.ADMIN)
    @Post()
    signup(@Body() signupDto: SignupDto) {
        return this.authService.signUp(signupDto);
    }
}
