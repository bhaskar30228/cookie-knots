import type { PrismaClient } from "@mydb/db";

export const loginRepo={
    find: async (prisma: PrismaClient, input: {email:string}) => {
        return prisma.user.findUnique({
            where: { email: input.email },
        });
    }
}
