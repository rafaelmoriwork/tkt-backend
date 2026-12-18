import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from "@nestjs/common";
import type { FastifyReply } from "fastify";
import { ErroResponseDto } from "../dtos/response/erro-response.dto.ts";
import { ValidacaoException } from "../exceptions/validacao.exception.ts";

/**
 * Toda resposta de erro vira `{ mensagem }` (mais `campos` na validação).
 * O frontend decide o que fazer pelo status HTTP; erros inesperados não vazam detalhes.
 */
@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(HttpExceptionFilter.name);

  catch(excecao: unknown, host: ArgumentsHost): void {
    const resposta = host.switchToHttp().getResponse<FastifyReply>();

    if (!(excecao instanceof HttpException)) {
      this.logger.error(excecao);
      resposta
        .status(HttpStatus.INTERNAL_SERVER_ERROR)
        .send({ mensagem: "Erro interno no servidor." });
      return;
    }

    const corpo: ErroResponseDto = { mensagem: extrairMensagem(excecao) };
    if (excecao instanceof ValidacaoException) {
      corpo.campos = excecao.campos;
    }
    resposta.status(excecao.getStatus()).send(corpo);
  }
}

/** A mensagem passada no construtor da exceção (ex.: `new NotFoundException("...")`). */
function extrairMensagem(excecao: HttpException): string {
  const resposta = excecao.getResponse();
  if (typeof resposta === "string") {
    return resposta;
  }
  const { message } = resposta as { message?: string | string[] };
  if (Array.isArray(message)) {
    return message.join(" ");
  }
  return message ?? excecao.message;
}
