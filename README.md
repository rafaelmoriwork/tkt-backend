# Backend TKT

API da aplicação de ingressos: NestJS (Fastify), TypeORM, MySQL e Swagger.

## Subir com Docker

```bash
cp .env.example .env
docker compose up -d --build
docker compose exec api npm run seed
```

- API: http://localhost:3333/api/v1
- Swagger: http://localhost:3333/docs

As migrations rodam sozinhas quando o container `api` sobe em modo dev.
Pela raiz do projeto (`tkt/`), `docker compose up` sobe todos os projetos juntos.

## Comandos

| Comando | O que faz |
|---|---|
| `npm run start:dev` | API com hot reload (fora do Docker; usa `DB_HOST` do `.env`) |
| `npm run build` | Compila para `dist/` |
| `npm run lint` / `npm run lint:fix` | ESLint, com as mesmas regras do frontend |
| `npm run format` | Prettier |
| `npm test` | Testes unitários (Jest) |
| `npm run migration:generate -- src/database/main/migrations/<Nome>` | Gera migration comparando as entidades com o banco |
| `npm run migration:create -- src/database/main/migrations/<Nome>` | Cria migration vazia |
| `npm run migration:run` / `npm run migration:revert` | Aplica ou desfaz migrations |
| `npm run seed` | Executa os `.sql` de `src/database/seeds/` em ordem |

Dentro do Docker, rode os comandos com `docker compose exec api <comando>`.

## Estrutura

```
src/
├── config/        # validação do .env, TypeORM e Swagger
├── common/        # DTOs, exceções e filtro de erros compartilhados
├── database/      # conexões (main/ com data-source e migrations) e seeds (.sql)
└── modules/
    └── usuarios/
        ├── controllers/
        ├── services/
        ├── dtos/request/ e dtos/response/
        ├── entities/
        └── enums/
```

## Erros

O frontend identifica o erro pelo status HTTP (400, 404, 409, 500...). O corpo
traz só uma mensagem legível, a mesma passada na exceção:
`{ "mensagem": "Usuário não encontrado." }`. Erros de validação (400) trazem
também `campos`, com as mensagens por campo. Nos services, use as exceções do
próprio NestJS (`NotFoundException`, `ConflictException`...) com a mensagem.
