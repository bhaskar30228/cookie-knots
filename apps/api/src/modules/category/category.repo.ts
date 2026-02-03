import { PrismaClient } from "@prisma/client";
import { CategoryQueryInput, CreateCategoryInput } from "./categorySchema";

export const categoryRepo={
    getAll:async (prisma:PrismaClient,params:CategoryQueryInput)=>{
        return prisma.category.findMany({
            where: {
                isActive: params.isActive !== undefined ? params.isActive : true,
            },
            skip: (params.page - 1) * params.limit,
            take: params.limit,
            orderBy: { createdAt: 'desc'  },
        })
    },
    create: async (prisma:PrismaClient,input:CreateCategoryInput)=>{
        return prisma.category.create({
            data:{
                name:input.name,
                slug:input.slug,
                isActive:input.isActive
            }
        })
    }
}