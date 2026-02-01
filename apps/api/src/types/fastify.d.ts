import "fastify";
import type { PrismaClient } from "@mydb/db";

declare module "fastify" {
  interface FastifyInstance {
    prisma: PrismaClient;
  }

  interface FastifyRequest {
    user?: {
      sub: string;
      email: string;
      role: "ADMIN" | "CUSTOMER";
    };
  }
}
