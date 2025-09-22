import { PartialType } from '@nestjs/mapped-types';
import { CreateFacturaDto } from './create-factura.dto';
import { IsBoolean, IsDateString, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString, Matches, MinLength } from 'class-validator';

export class UpdateFacturaDto extends PartialType(CreateFacturaDto) {

    @IsOptional()
    @IsNumber()
    @IsPositive({ message: 'El total debe ser mayor a 0' })
    total?: number;

    @IsOptional()
    @IsString()
    @IsNotEmpty({ message: 'El nombre de fantasía es obligatorio' })
    @MinLength(3)
    nombreFantasia?: string;

    @IsOptional()
    @Matches(/^([0-2][0-9]|3[0-1])\/(0[1-9]|1[0-2])\/\d{4}$/, { message: 'La fecha debe tener el formato dd/mm/aaaa' })
    fechaFundacion?: string;

    @IsOptional()
    @IsNotEmpty({ message: 'El usuarioId es obligatorio' })
    usuarioId?: number;

    @IsOptional()
    @IsBoolean()
    disponible?: boolean;
}
