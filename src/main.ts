import { ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import {
  FastifyAdapter,
  NestFastifyApplication,
} from "@nestjs/platform-fastify";
import { AppModule } from "./app.module.ts";
import { ValidacaoException } from "./common/exceptions/validacao.exception.ts";
import { HttpExceptionFilter } from "./common/filters/http-exception.filter.ts";
import type { Env } from "./config/env.validation.ts";
import { configurarSwagger } from "./config/swagger.config.ts";

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter({ logger: true }),
  );
  const config = app.get<ConfigService<Env, true>>(ConfigService);

  app.setGlobalPrefix("api/v1");
  app.enableCors({ origin: config.get("CORS_ORIGIN", { infer: true }) });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      exceptionFactory(erros) {
        return ValidacaoException.deErros(erros);
      },
    }),
  );
  app.useGlobalFilters(new HttpExceptionFilter());
  configurarSwagger(app);

  await app.listen(config.get("PORT", { infer: true }), "0.0.0.0");
}

void bootstrap();
