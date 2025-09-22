import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';
import { jwtConstants } from '../constants/jws.constant';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    private readonly jwtService: JwtService,
  ) {}

  //Método que se ejecuta antes de que se llame a una petición protegida
  async canActivate( context: ExecutionContext ): Promise<boolean> {


    // El request es lo que envía el cliente, es información de la petición
    const request = context.switchToHttp().getRequest();
    
    const token = this.extractTokenFromHeader(request);

    if (!token) {
      throw new UnauthorizedException();
    }

    try {
      const payload = await this.jwtService.verifyAsync(
        // Verificamos si el token es igual a la palabra secreta
        token, {
        secret: jwtConstants.secret,
      });
      request['user'] = payload;
    } catch (error) {
      throw new UnauthorizedException();
    }

    return true;
  }

  // Método para extraer el token del header de la petición
  private extractTokenFromHeader(request: Request) : string | undefined{
    const [type, token] = request.headers.authorization?.split(" ") ?? []; // "Brearer" espacio [token]
    return type === "Bearer" ? token : undefined;
  }
}