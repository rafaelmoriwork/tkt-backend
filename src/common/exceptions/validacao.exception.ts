import { BadRequestException } from "@nestjs/common";
import type { ValidationError } from "class-validator";

/** Dados inválidos, com as mensagens agrupadas por campo. */
export class ValidacaoException extends BadRequestException {
  constructor(readonly campos: Record<string, string[]>) {
    super("Dados inválidos.");
  }

  static deErros(erros: ValidationError[]): ValidacaoException {
    const campos: Record<string, string[]> = {};
    function coletar(lista: ValidationError[], prefixo: string): void {
      for (const erro of lista) {
        const caminho = prefixo ? `${prefixo}.${erro.property}` : erro.property;
        if (erro.constraints) {
          campos[caminho] = Object.values(erro.constraints);
        }
        if (erro.children?.length) {
          coletar(erro.children, caminho);
        }
      }
    }
    coletar(erros, "");
    return new ValidacaoException(campos);
  }
}
