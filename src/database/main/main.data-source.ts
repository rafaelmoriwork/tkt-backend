import "reflect-metadata";
import { loadEnvFile } from "node:process";
import MainDatabaseConnection from "./main-database.connection.ts";

/** Usado pela CLI do TypeORM (migrations) e pelo script de seeds. */
try {
  loadEnvFile();
} catch {
  // Sem .env: usa as variáveis já definidas no ambiente (ex.: Docker).
}

export default new MainDatabaseConnection().createDataSource();
