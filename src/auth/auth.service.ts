import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { UsuarioService } from 'src/usuario/usuario.service';
import { RegisterDto } from './dto/register.dto';
import bcryptjs from 'node_modules/bcryptjs';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {

    constructor(
        private readonly usuarioService: UsuarioService,
        private readonly jwtService: JwtService
    ) {}

    async login({ email, password }: LoginDto) {
        const user = await this.usuarioService.findoneByEmail(email);

        if (!user) {
            throw new UnauthorizedException('Email is incorrect');
        }

        const isPasswordValid = await bcryptjs.compare(password, user.password);

        if (!isPasswordValid) {
            throw new UnauthorizedException('Password is incorrect');
        }

        const payload = { email: user.email }; 
        
        const token = await this.jwtService.signAsync(payload); 
        
        return {
            token, 
            email,
        };
    }

    async register({ nombreCompleto, fechaNacimiento, dni, sexo, estadoCivil, email, password }: RegisterDto) { 

        const user = await this.usuarioService.findoneByEmail(email);

        if (user) {
            throw new BadRequestException('User already exists');
        }

        return await this.usuarioService.create({
            nombreCompleto,
            fechaNacimiento,
            dni,
            sexo,
            estadoCivil,
            email,
            password: await bcryptjs.hash(password, 10),
        });
    }
}
