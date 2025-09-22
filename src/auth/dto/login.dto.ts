import { Transform } from "class-transformer";
import { IsEmail, IsString, MinLength } from "class-validator";

export class LoginDto {
    
    @IsEmail()
    email: string;

    @Transform(({ value }) => value.trim()) // Elimina espacios en blanco al inicio y al final
    @IsString()
    @MinLength(6)
    password: string;
}