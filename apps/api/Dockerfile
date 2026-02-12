FROM node:20-slim AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable
RUN apt-get update && apt-get install -y openssl

FROM base AS builder
WORKDIR /usr/src/app

# Copy root workspace files
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
# Copy the packages and the api app
COPY packages/db ./packages/db
COPY apps/api ./apps/api

# Install and Build
RUN pnpm install --frozen-lockfile
RUN pnpm --filter @mydb/db run build
RUN pnpm --filter api run build

FROM base AS runner
WORKDIR /usr/src/app
# Copy only the built output and necessary modules
COPY --from=builder /usr/src/app/node_modules ./node_modules
COPY --from=builder /usr/src/app/apps/api/dist ./apps/api/dist
COPY --from=builder /usr/src/app/apps/api/package.json ./apps/api/package.json
COPY --from=builder /usr/src/app/packages/db/dist ./packages/db/dist

EXPOSE 4000
CMD ["node", "apps/api/dist/index.js"]