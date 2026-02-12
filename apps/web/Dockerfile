FROM node:20-slim AS base
ENV PNPM_HOME="/pnpm"
ENV PATH="$PNPM_HOME:$PATH"
RUN corepack enable

FROM base AS builder
WORKDIR /usr/src/app
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY apps/web ./apps/web
# If Web uses DB package, copy it too
# COPY packages/db ./packages/db 

RUN pnpm install --frozen-lockfile
RUN pnpm --filter @practice/web build

FROM base AS runner
WORKDIR /usr/src/app
ENV NODE_ENV production

# Next.js standalone output moves the necessary files to this folder
COPY --from=builder /usr/src/app/apps/web/.next/standalone ./
COPY --from=builder /usr/src/app/apps/web/.next/static ./apps/web/.next/static
COPY --from=builder /usr/src/app/apps/web/public ./apps/web/public

EXPOSE 3000
CMD ["node", "server.js"]