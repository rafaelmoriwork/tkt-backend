import type { INestApplication } from "@nestjs/common";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";

/** Documentação disponível em /docs. */
export function configurarSwagger(app: INestApplication): void {
  const config = new DocumentBuilder()
    .setTitle("TKT API")
    .setDescription("API da aplicação de ingressos")
    .setVersion("1.0")
    .build();
  const documento = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup("docs", app, documento);
}
