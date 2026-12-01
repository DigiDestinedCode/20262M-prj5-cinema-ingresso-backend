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

# URL dummy em formato MySQL para o prisma.config.ts durante o build
RUN DATABASE_URL="mysql://dummy:dummy@localhost:3306/dummy" \
    npx prisma generate \
    && npm run build

# Estágio 3: Apenas dependências de produção (camada em cache)
FROM base AS production-dependencies
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Estágio 4: Runtime final
FROM base AS runtime
ENV NODE_ENV=production
ENV PORT=3000

COPY --from=production-dependencies /app/node_modules ./node_modules
COPY --from=dependencies /app/dist ./dist
COPY --from=dependencies /app/package.json ./package.json

EXPOSE 3000

CMD ["node", "dist/main.js"]