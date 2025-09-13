import {IsEmail, IsNotEmpty, IsEnum, MinLength} from 'class-validator';
import {UserRole} from "../../shared-entities-and-services/user-entity";

export class SignupDto {
    @IsNotEmpty()
    name: string;

    @IsEmail()
    email: string;

    @IsNotEmpty()
    @MinLength(4)
    password: string;
    @IsEnum(UserRole)
    role: UserRole;
}
