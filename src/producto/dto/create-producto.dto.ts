import { IsInt, IsNumber, IsPositive, IsString, Min, MinLength } from "class-validator";

export class CreateProductoDto {
    @IsString()
    @MinLength(3)
    nombre: string;

    @IsNumber()
    @IsPositive({ message: 'El precio unitario debe ser mayor que 0' })
    precioUnitario: number;

    @IsString()
    @MinLength(5)
    descripcion: string;

    @IsInt()
    @Min(0, { message: 'El stock no puede ser negativo' })
    stock: number;
}
