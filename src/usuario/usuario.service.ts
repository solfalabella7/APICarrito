import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';
import { PrismaService } from 'src/prisma.service';
import { PassThrough } from 'stream';

@Injectable()
export class UsuarioService {

  constructor(private prisma: PrismaService) {}

  async create({nombreCompleto, fechaNacimiento, dni, sexo, estadoCivil, email, password}: CreateUsuarioDto) { 

    const user = await this.findoneByDni(dni);

    if (user) {
            throw new BadRequestException('El DNI ya está registrado');
        }

    return await this.prisma.usuario.create( 
      { data: {
        nombreCompleto: nombreCompleto,
        fechaNacimiento: new Date(fechaNacimiento.split('/').reverse().join('-')),
        dni: dni,
        sexo: sexo,
        estadoCivil: estadoCivil,
        email: email, 
        password: password
      }});
  }

  async findoneByDni(dni: string) {
    return await this.prisma.usuario.findUnique({ where: { dni } });
  }

  async findoneByEmail(email: string) {
    return await this.prisma.usuario.findUnique({ where: { email } });
  }

  async findAll() {
    return await this.prisma.usuario.findMany({ where: { disponible: true } });
  }

  async findOne(id: number) {
    return await this.prisma.usuario.findUnique({ where: { id } });
  }

  async update(id: number, { nombreCompleto, fechaNacimiento, dni, sexo, estadoCivil, disponible, }: UpdateUsuarioDto) {

    if (dni) {
      const user = await this.findoneByDni(dni);
      if (user && user.id !== id) {
        throw new BadRequestException('El DNI ya está registrado');
      }
    }  

    return await this.prisma.usuario.update({ 
      where: { id }, 
      data: {
        nombreCompleto: nombreCompleto,
        fechaNacimiento: fechaNacimiento ? new Date(fechaNacimiento.split('/').reverse().join('-')) : undefined,
        dni: dni,
        sexo: sexo,
        estadoCivil: estadoCivil,
        disponible: disponible
      } 
    });
  }

  async remove(id: number) {
    const usuario = await this.prisma.usuario.findUnique({ where: { id } });
    
    if (!usuario) {
      throw new BadRequestException('Usuario no encontrado');
    }

    return await this.prisma.usuario.update({ where: { id } , data: { disponible: false } });
  }
}
