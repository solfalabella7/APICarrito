import { IsDateString, IsNotEmpty, IsNumber, IsPositive, IsString, Matches, MinLength } from "class-validator";

export class CreateFacturaDto {

    @IsString()
    @IsNotEmpty({ message: 'El nombre de fantasía es obligatorio' })
    @MinLength(3)
    nombreFantasia: string;

    @IsString()
    @Matches(/^([0-2][0-9]|3[0-1])\/(0[1-9]|1[0-2])\/\d{4}$/, { message: 'La fecha debe tener el formato dd/mm/aaaa' })
    fechaFundacion: string;

    @IsNotEmpty({ message: 'El usuarioId es obligatorio' })
    usuarioId: number;

}
