import type { PrismaClient } from "@mydb/db";

export const loginRepo={
    find: async (prisma: PrismaClient, input: {email:string}) => {
        return prisma.user.findUnique({
            where: { email: input.email },
        });
    }
}


export const me={
    data:async(prisma:PrismaClient,userId:string)=>{
        return  prisma.user.findUnique({
        where: { id: userId },
        select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isEmailVerified: true,
        createdAt: true,
        addresses: {
            where: { isDefault: true }
        }
        },
    });
    }
}