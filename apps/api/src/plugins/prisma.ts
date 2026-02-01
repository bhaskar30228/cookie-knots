import fp from "fastify-plugin";
import { getPrismaClient } from "@mydb/db";

export const prismaPlugin = fp(
  async (app) => {
    const prisma = getPrismaClient();

    await prisma.$connect();

    app.decorate("prisma", prisma);

    app.addHook("onClose", async () => {
      await prisma.$disconnect();
    });
  },
  { name: "prisma" }
);
