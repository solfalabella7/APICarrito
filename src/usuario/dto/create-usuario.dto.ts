import { Transform } from "class-transformer";
import { IsEmail, IsIn, IsNotEmpty, IsString, Matches, MinLength } from "class-validator";

export class CreateUsuarioDto {
    
    @IsString()
    @IsNotEmpty({ message: 'El nombre completo es obligatorio' })
    @MinLength(3)
    nombreCompleto: string;

    @Matches(/^([0-2][0-9]|3[0-1])\/(0[1-9]|1[0-2])\/\d{4}$/, { message: 'La fecha debe tener el formato dd/mm/aaaa' })
    fechaNacimiento: string;

    @IsString()
    @IsNotEmpty({ message: 'El DNI es obligatorio' })
    @Matches(/^[0-9]+$/, { message: 'El DNI solo debe contener números' })
    dni: string;

    @IsString()
    @IsIn(['Masculino', 'Femenino', 'Otro'], { message: 'Sexo debe ser Masculino, Femenino u Otro' })
    sexo: string;

    @IsString()
    @IsIn(['Soltero', 'Casado', 'Divorciado', 'Viudo'], { message: 'Estado civil inválido' })
    estadoCivil: string;

    @IsEmail()
    email: string;

    @Transform(({ value }) => value.trim()) // Elimina espacios en blanco al inicio y al final
    @IsString()
    @MinLength(6)
    password: string;
}