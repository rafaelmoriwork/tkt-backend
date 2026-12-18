import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { validarEnv } from "./config/env.validation.ts";
import DatabaseModule from "./database/database.module.ts";
import { UsuariosModule } from "./modules/usuarios/usuarios.module.ts";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, validate: validarEnv }),
    DatabaseModule,
    UsuariosModule,
  ],
})
export class AppModule {}
