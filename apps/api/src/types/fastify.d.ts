import "fastify";
import type { PrismaClient } from "@mydb/db";
import { AuthUser } from "../plugins/auth";

declare module "fastify" {
  interface FastifyInstance {
    prisma: PrismaClient;
  }

  interface FastifyRequest {
    user?: AuthUser;
  }
}
