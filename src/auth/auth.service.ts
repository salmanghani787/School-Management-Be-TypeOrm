import {Injectable} from '@nestjs/common';
import {InjectRepository} from "@nestjs/typeorm";
import {User} from "../shared-entities-and-services/user-entity";
import {Repository} from "typeorm";
import {SignupDto} from "./dto/create-auth.dto";
import * as bcrypt from 'bcrypt';


@Injectable()
export class AuthService {
    constructor(@InjectRepository(User) private readonly userRepo: Repository<User>) {
    }

    async signUp(signupDto: SignupDto) {
        const {name, email, password, role} = signupDto;
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = this.userRepo.create({name, email, password: hashedPassword, role});
        return this.userRepo.save(user);
    }

}
