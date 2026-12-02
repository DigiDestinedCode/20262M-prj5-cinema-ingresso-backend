# Estágio 1: Base
FROM node:22-bookworm-slim AS base
WORKDIR /app

RUN apt-get update \
    && apt-get install -y --no-install-recommends ca-certificates openssl \
    && rm -rf /var/lib/apt/lists/*

# Estágio 2: Dependências completas + Build
# FROM base AS dependencies
COPY package.json package-lock.json ./
# COPY prisma ./prisma/

RUN npm ci \
    --fetch-retries=5 \
    --fetch-retry-mintimeout=20000 \
    --fetch-retry-maxtimeout=120000 \
    --fetch-timeout=600000 \
    --no-audit \
    --no-fund

COPY . .

# depois descobrir por que a ordem quebra o código
# Estágio 3: Apenas dependências de produção + Prisma Client gerado
# FROM base AS production-dependencies
# COPY package.json package-lock.json ./
# COPY prisma ./prisma/

RUN DATABASE_URL="mysql://dummy:dummy@localhost:3306/dummy"
    npx prisma generate && \
    npm run build && \
    find dist -name "main.js"

# Estágio 4: Runtime final
FROM base AS runtime
ENV NODE_ENV=development
ENV PORT=7514

# COPY --from=production-dependencies /app/node_modules ./node_modules
# COPY --from=dependencies /app/dist ./dist
# COPY --from=dependencies /app/package.json ./package.json

EXPOSE 7514

CMD ["node", "dist/main.js"]