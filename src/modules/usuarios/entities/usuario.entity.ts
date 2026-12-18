import {
  Column,
  CreateDateColumn,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from "typeorm";
import { Status } from "../../status/entities/status.entity.ts";
import { StatusEnum } from "../../status/enums/status.enum.ts";

@Entity({ name: "usuarios" })
export class Usuario {
  @PrimaryGeneratedColumn("increment", { type: "int" })
  id: number;

  @Column({ type: "varchar", length: 100 })
  nome: string;

  @Index("UQ_usuarios_email", { unique: true })
  @Column({ type: "varchar", length: 254 })
  email: string;

  /** Hash bcrypt; nunca sai da API. */
  @Column({ type: "varchar", length: 255, select: false })
  senha: string;

  @Column({ name: "status_id", type: "int", default: StatusEnum.Ativo })
  statusId: StatusEnum;

  @ManyToOne(() => Status, { nullable: false })
  @JoinColumn({
    name: "status_id",
    foreignKeyConstraintName: "FK_usuarios_status",
  })
  status: Status;

  @CreateDateColumn({ name: "criado_em", type: "datetime" })
  criadoEm: Date;

  @UpdateDateColumn({ name: "atualizado_em", type: "datetime" })
  atualizadoEm: Date;
}
