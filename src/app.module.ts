import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsuarioModule } from './usuario/usuario.module';
import { FacturaModule } from './factura/factura.module';
import { DetalleFacturaModule } from './detalle-factura/detalle-factura.module';
import { ProductoModule } from './producto/producto.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [UsuarioModule, FacturaModule, DetalleFacturaModule, ProductoModule, AuthModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
