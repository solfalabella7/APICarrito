import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateFacturaDto } from './dto/create-factura.dto';
import { UpdateFacturaDto } from './dto/update-factura.dto';
import { PrismaService } from 'src/prisma.service';
import { Factura } from './entities/factura.entity';

@Injectable()
export class FacturaService {

  constructor(private prisma: PrismaService){}

  async create( createFacturaDto: CreateFacturaDto) {
    const usuario = await this.prisma.usuario.findUnique({
      where: { id: createFacturaDto.usuarioId },
    });

    if (!usuario) {
      throw new NotFoundException(`Usuario con id ${createFacturaDto.usuarioId} no existe`);
    }

    if (!usuario.disponible) {
      throw new BadRequestException(`Usuario con id ${createFacturaDto.usuarioId} no esta disponible`);
    }

    return await this.prisma.factura.create({ data: createFacturaDto });
  }

  async recalculateTotal(facturaId: number) {

    const detalles = await this.prisma.detalleFactura.findMany({
      where: { facturaId },
      select: { subtotal: true, disponible: true }
    });

    const total = detalles.reduce((sum, detalle) => sum + detalle.subtotal, 0);

    return await this.prisma.factura.update({
      where: { id: facturaId },
      data: { total }
    });
  }

  

  async findAll() {
    return await this.prisma.factura.findMany({ where: { disponible: true } });
  }

  async findOne(id: number) {
    return await this.prisma.factura.findUnique({ where: { id } });
  }

  async update(id: number, updateFacturaDto: UpdateFacturaDto) {
    const factura = await this.prisma.Factura.findUnique({ where: { id } });

    const usuarioId = updateFacturaDto.usuarioId ?? factura.usuarioId;

    const usuario = await this.prisma.usuario.findUnique({
      where: { id: usuarioId },
    });

    if (!usuario) {
      throw new NotFoundException(`Usuario con id ${updateFacturaDto.usuarioId} no existe`);
    }

    if (!usuario.disponible) {
      throw new BadRequestException(`Usuario con id ${updateFacturaDto.usuarioId} no esta disponible`);
    }

    return await this.prisma.factura.update({ where: { id }, data: updateFacturaDto });
  }

  async remove(id: number) {
    const factura = await this.prisma.factura.findUnique({ where: { id } });

    if (!factura) {
      throw new BadRequestException('Factura no encontrada');
    }
    
    return await this.prisma.factura.update({ where: { id } , data: { disponible: false } });
  }

}
