# Estágio 1: Base
FROM node:22-bookworm-slim AS base
WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates openssl \
    && rm -rf /var/lib/apt/lists/*

# Estágio 2: Dependências completas + Build
FROM base AS dependencies
COPY package.json package-lock.json ./
COPY prisma ./prisma/

RUN npm ci

COPY . .

# depois descobrir por que a ordem quebra o código
# Estágio 3: Apenas dependências de produção + Prisma Client gerado
FROM base AS production-dependencies
COPY package.json package-lock.json ./
COPY prisma ./prisma/

RUN npm ci --omit=dev \
    && DATABASE_URL="mysql://dummy:dummy@localhost:3306/dummy" npx prisma generate

# Estágio 4: Runtime final
FROM base AS runtime
ENV NODE_ENV=production
ENV PORT=7514

COPY --from=production-dependencies /app/node_modules ./node_modules
COPY --from=dependencies /app/dist ./dist
COPY --from=dependencies /app/package.json ./package.json

EXPOSE 7514

CMD ["node", "dist/main.js"]