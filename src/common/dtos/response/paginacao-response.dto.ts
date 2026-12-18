export class PaginacaoResponseDto<T> {
  itens: T[];
  pagina: number;
  totalPaginas: number;
  totalItens: number;

  static criar<T>(
    itens: T[],
    totalItens: number,
    pagina: number,
    porPagina: number,
  ): PaginacaoResponseDto<T> {
    const resposta = new PaginacaoResponseDto<T>();
    resposta.itens = itens;
    resposta.pagina = pagina;
    resposta.totalItens = totalItens;
    resposta.totalPaginas = Math.max(1, Math.ceil(totalItens / porPagina));
    return resposta;
  }
}
