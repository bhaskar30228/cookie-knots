import { PrismaClient } from "@prisma/client";

let prisma: PrismaClient | null = null;

export function getPrismaClient() {

  console.log(prisma,"is prisma hai ki ni ")
  if (!prisma) {
    prisma = new PrismaClient();
  }
  return prisma;
}
