import { PartialType } from '@nestjs/mapped-types';
import { CreateProductoDto } from './create-producto.dto';
import { IsBoolean, IsInt, IsNumber, IsOptional, IsPositive, IsString, Min, MinLength } from 'class-validator';

export class UpdateProductoDto extends PartialType(CreateProductoDto) {

    @IsOptional()
    @IsString()
    @MinLength(3)
    nombre?: string;

    @IsOptional()
    @IsNumber()
    @IsPositive({ message: 'El precio unitario debe ser mayor que 0' })
    precioUnitario?: number;

    @IsOptional()
    @IsString()
    @MinLength(5)
    descripcion?: string;

    @IsOptional()
    @IsInt()
    @Min(0, { message: 'El stock no puede ser negativo' })
    stock?: number;

    @IsOptional()
    @IsBoolean()
    disponible?: boolean;
}
