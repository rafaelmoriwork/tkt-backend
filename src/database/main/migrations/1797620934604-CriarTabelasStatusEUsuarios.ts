import { MigrationInterface, QueryRunner } from "typeorm";

export class CriarTabelasStatusEUsuarios1797620934604 implements MigrationInterface {
  name = "CriarTabelasStatusEUsuarios1797620934604";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE TABLE status (
        id   INT         NOT NULL AUTO_INCREMENT,
        nome VARCHAR(50) NOT NULL,
        PRIMARY KEY (id),
        UNIQUE INDEX UQ_status_nome (nome)
      ) ENGINE=InnoDB
    `);

    // Ids explícitos: precisam bater com o StatusEnum.
    await queryRunner.query(`
      INSERT INTO status (id, nome) VALUES
        (1, 'Ativo'),
        (2, 'Inativo')
    `);

    await queryRunner.query(`
      CREATE TABLE usuarios (
        id            INT          NOT NULL AUTO_INCREMENT,
        nome          VARCHAR(100) NOT NULL,
        email         VARCHAR(254) NOT NULL,
        senha         VARCHAR(255) NOT NULL,
        status_id     INT          NOT NULL DEFAULT 1,
        criado_em     DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6),
        atualizado_em DATETIME(6)  NOT NULL DEFAULT CURRENT_TIMESTAMP(6)
                                   ON UPDATE CURRENT_TIMESTAMP(6),
        PRIMARY KEY (id),
        UNIQUE INDEX UQ_usuarios_email (email),
        CONSTRAINT FK_usuarios_status
          FOREIGN KEY (status_id) REFERENCES status (id)
      ) ENGINE=InnoDB
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE usuarios`);
    await queryRunner.query(`DROP TABLE status`);
  }
}
