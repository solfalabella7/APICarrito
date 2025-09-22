import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class ProductoService {

  constructor(private prisma: PrismaService){}

  async create(createProductoDto: CreateProductoDto) {
    return await this.prisma.producto.create({ data: createProductoDto });
  }

  async findAll() {
    return await this.prisma.producto.findMany({ where: { disponible: true } });
  }

  async findOne(id: number) {
    return await this.prisma.producto.findUnique({ where: { id } });
  }

  async update(id: number, updateProductoDto: UpdateProductoDto) {
    return await this.prisma.producto.update({ where: { id }, data: updateProductoDto });
  }

  async remove(id: number) {
    const producto = await this.prisma.producto.findUnique({ where: { id } });

    if (!producto) {
      throw new BadRequestException('Producto no encontrado');
    }

    return await this.prisma.producto.update({ where: { id } , data: { disponible: false } });
  }
}
