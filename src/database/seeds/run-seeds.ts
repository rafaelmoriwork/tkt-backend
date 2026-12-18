import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { DataSource } from "typeorm";
import dataSource from "../main/main.data-source.ts";

/** Executa, em ordem alfabética, todos os .sql desta pasta. Rode depois das migrations. */
async function executarSeeds(): Promise<void> {
  const conexao = new DataSource({
    ...dataSource.options,
    extra: { allowPublicKeyRetrieval: true, multipleStatements: true },
  } as typeof dataSource.options);
  await conexao.initialize();

  try {
    const arquivos = (await readdir(import.meta.dirname))
      .filter((arquivo) => arquivo.endsWith(".sql"))
      .sort();
    for (const arquivo of arquivos) {
      const sql = await readFile(join(import.meta.dirname, arquivo), "utf8");
      await conexao.query(sql);
      console.log(`Seed executado: ${arquivo}`);
    }
  } finally {
    await conexao.destroy();
  }
}

executarSeeds().catch((erro: unknown) => {
  console.error(erro);
  process.exit(1);
});
