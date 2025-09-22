import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateDetalleFacturaDto } from './dto/create-detalle-factura.dto';
import { UpdateDetalleFacturaDto } from './dto/update-detalle-factura.dto';
import { PrismaService } from 'src/prisma.service';
import { FacturaService } from 'src/factura/factura.service';

@Injectable()
export class DetalleFacturaService {

  constructor(
    private prisma: PrismaService,
    private facturaService: FacturaService
  ){}

  async create({ cantidad, productoId, facturaId }: CreateDetalleFacturaDto) {

    const factura = await this.prisma.factura.findUnique({
      where: { id: facturaId },
    });

    if (!factura) {
      throw new NotFoundException(
        `Factura con id ${facturaId} no existe`,
      );
    }

    if (!factura.disponible) {
      throw new BadRequestException(
        `Factura con id ${facturaId} no está disponible`,
      );
    }

    const producto = await this.prisma.producto.findUnique({ 
      where: { id: productoId }
    });

    if (!producto) {
        throw new NotFoundException(
          `Producto con id ${productoId} no existe`,
        );
      }

      if (!producto.disponible) {
        throw new BadRequestException(
          `Producto con id ${productoId} no está disponible`,
        );
      }


    const subtotal = producto.precioUnitario * cantidad;

    const detalle = await this.prisma.detalleFactura.create({
      data: {
        cantidad: cantidad,
        subtotal: subtotal,
        producto: { connect: { id: productoId } },
        factura: { connect: { id: facturaId } },
      }
    });

    await this.facturaService.recalculateTotal(facturaId);

    return await detalle;

  }


  async findAll() {
    return await this.prisma.detalleFactura.findMany({ where: { disponible: true } });
  }

  async findOne(id: number) {
    return await this.prisma.detalleFactura.findUnique({ where: { id } });
  }

  async update(id: number, data: { cantidad?: number; productoId?: number; facturaId?: number; disponible?: boolean }) {
    const detalle = await this.prisma.detalleFactura.findUnique({ where: { id }, include: { producto: true } });  

    if (!detalle) { 
      throw new BadRequestException('DetalleFactura no encontrado');
    }

    const cantidad = data.cantidad ?? detalle.cantidad;
    const productoId = data.productoId ?? detalle.productoId;
    const facturaId = data.facturaId ?? detalle.facturaId;

    const producto = await this.prisma.producto.findUnique({ where: { id: productoId }});

    if (!producto) {
      throw new BadRequestException('Producto no encontrado');
    }

    if (!producto.disponible) {
      throw new BadRequestException('Producto no disponible');
    }

    const factura = await this.prisma.factura.findUnique({ where: { id: facturaId },});

    if (!factura) {
      throw new NotFoundException(`Factura con id ${facturaId} no existe`);
    }

    if (!factura.disponible) {
      throw new BadRequestException( `Factura con id ${facturaId} no está disponible`);
    }

    const subtotal = producto.precioUnitario * cantidad;

    const updateData: any = {
      cantidad,
      subtotal,
    };

    if (typeof data.disponible !== 'undefined') {
      updateData.disponible = data.disponible;
    }

    if (data.productoId) {
      updateData.producto = { connect: { id: productoId } };
    }

    if (data.facturaId) {
      updateData.factura = { connect: { id: data.facturaId } };
    }

    const detalleActualizado = await this.prisma.detalleFactura.update({
      where: { id },
      data: updateData,
    });

    await this.facturaService.recalculateTotal(data.facturaId ?? detalle.facturaId);

    return detalleActualizado

  }

  async remove(id: number) {
    const detalle = await this.prisma.detalleFactura.findUnique({ where: { id } });

    if (!detalle) {
      throw new BadRequestException('DetalleFactura no encontrado');
    }

    await this.prisma.detalleFactura.update({ where: { id } , data: { disponible: false } });

    await this.facturaService.recalculateTotal(detalle.facturaId);
  }
}
