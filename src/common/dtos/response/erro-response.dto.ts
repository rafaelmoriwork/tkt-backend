import { ApiPropertyOptional } from "@nestjs/swagger";

export class ErroResponseDto {
  /** @example "Usuário não encontrado." */
  mensagem: string;

  /** Mensagens por campo, só em erros de validação (400). */
  @ApiPropertyOptional({
    type: Object,
    example: { email: ["email must be an email"] },
  })
  campos?: Record<string, string[]>;
}
