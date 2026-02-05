import { PrismaClient } from "@mydb/db";

export async function createProductImage(
  prisma: PrismaClient,
  data: {
    url: string;
    productId: string;
  }
) {
  return prisma.productImage.create({
    data,
  });
}
