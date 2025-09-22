import { PartialType } from '@nestjs/mapped-types';
import { CreateUsuarioDto } from './create-usuario.dto';
import { IsBoolean, IsIn, IsOptional, IsString, Matches, MinLength } from 'class-validator';

export class UpdateUsuarioDto extends PartialType(CreateUsuarioDto) {
    @IsOptional()
    @IsString()
    @MinLength(3)
    nombreCompleto?: string;

    @IsOptional()
    @Matches(/^([0-2][0-9]|3[0-1])\/(0[1-9]|1[0-2])\/\d{4}$/, { message: 'La fecha debe tener el formato dd/mm/aaaa' })
    fechaNacimiento?: string;

    @IsOptional()
    @IsString()
    @Matches(/^[0-9]+$/, { message: 'El DNI solo debe contener números' })
    dni?: string;

    @IsOptional()
    @IsString()
    @IsIn(['Masculino', 'Femenino', 'Otro'], { message: 'Sexo debe ser Masculino, Femenino u Otro' })
    sexo?: string;

    @IsOptional()
    @IsString()
    @IsIn(['Soltero', 'Casado', 'Divorciado', 'Viudo'], { message: 'Estado civil inválido' })
    estadoCivil?: string;

    @IsOptional()
    @IsBoolean()
    disponible?: boolean;
}
