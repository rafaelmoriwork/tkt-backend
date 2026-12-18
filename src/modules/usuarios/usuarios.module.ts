import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsuariosController } from "./controllers/usuarios.controller.ts";
import { Usuario } from "./entities/usuario.entity.ts";
import { UsuariosService } from "./services/usuarios.service.ts";

@Module({
  imports: [TypeOrmModule.forFeature([Usuario])],
  controllers: [UsuariosController],
  providers: [UsuariosService],
})
export class UsuariosModule {}
