import { Column, Entity, Index, PrimaryGeneratedColumn } from "typeorm";

/** Os registros iniciais vêm da migration; os ids precisam bater com o StatusEnum. */
@Entity({ name: "status" })
export class Status {
  @PrimaryGeneratedColumn("increment", { type: "int" })
  id: number;

  @Index("UQ_status_nome", { unique: true })
  @Column({ type: "varchar", length: 50 })
  nome: string;
}
