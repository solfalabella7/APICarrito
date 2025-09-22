import { IsInt, IsNotEmpty, IsNumber, IsPositive, Min } from "class-validator";

export class CreateDetalleFacturaDto {

    @IsInt()
    @Min(1, { message: 'La cantidad mínima es 1' })
    cantidad: number;

    @IsInt({ message: 'El productoId debe ser un número entero' })
    @IsNotEmpty({ message: 'El productoId es obligatorio' })
    productoId: number;

    @IsInt({ message: 'El facturaId debe ser un número entero' })
    @IsNotEmpty({ message: 'El facturaId es obligatorio' })
    facturaId: number;  
}
