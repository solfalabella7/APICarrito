import { PartialType } from '@nestjs/mapped-types';
import { CreateDetalleFacturaDto } from './create-detalle-factura.dto';
import { IsBoolean, IsInt, IsNotEmpty, IsNumber, IsOptional, IsPositive, Min } from 'class-validator';

export class UpdateDetalleFacturaDto extends PartialType(CreateDetalleFacturaDto) {

    @IsOptional()
    @IsInt()
    @Min(1, { message: 'La cantidad mínima es 1' })
    cantidad?: number;

    @IsOptional()
    @IsInt({ message: 'El productoId debe ser un número entero' })
    @IsNotEmpty({ message: 'El productoId es obligatorio' })
    productoId?: number;

    @IsOptional()
    @IsInt({ message: 'El facturaId debe ser un número entero' })
    @IsNotEmpty({ message: 'El facturaId es obligatorio' })
    facturaId?: number;

    @IsOptional()
    @IsBoolean()
    disponible?: boolean;
}
