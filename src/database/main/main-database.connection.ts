import { Injectable } from "@nestjs/common";
import { join } from "node:path";
import type { DataSourceOptions } from "typeorm";
import DatabaseConnection from "../database-connection.ts";

@Injectable()
export default class MainDatabaseConnection extends DatabaseConnection {
  protected getDataSourceOptions(): DataSourceOptions {
    return {
      type: "mysql",
      host: process.env.DB_HOST ?? "localhost",
      port: Number(process.env.DB_PORT ?? 3306),
      database: process.env.DB_NAME,
      username: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      charset: "utf8mb4",
      timezone: "Z",
      // MySQL 8 sem SSL: o driver precisa buscar a chave pública do servidor.
      extra: { allowPublicKeyRetrieval: true },

      entities: [join(import.meta.dirname, "../../**/*.entity{.ts,.js}")],
      migrations: [join(import.meta.dirname, "migrations/*{.ts,.js}")],

      synchronize: false,
      migrationsRun: false,
    };
  }
}
