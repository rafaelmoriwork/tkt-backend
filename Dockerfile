# Imagem glibc (slim): o bcrypt traz binários prontos só para glibc.
FROM node:24-slim AS base
WORKDIR /app
COPY package.json package-lock.json ./

# Desenvolvimento: código montado por volume, com hot reload.
FROM base AS dev
RUN npm ci
CMD ["sh", "-c", "npm run migration:run && npm run start:dev"]

# Build de produção.
FROM base AS build
RUN npm ci
COPY . .
RUN npm run build && npm prune --omit=dev

# Produção: só dist e dependências de runtime.
FROM node:24-slim AS prod
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build /app/package.json ./
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
USER node
EXPOSE 3333
CMD ["node", "dist/main"]
