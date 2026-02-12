import type { PrismaClient } from "@mydb/db";
import { CreateProductInput, ProductQueryInput, UpdateProductInput } from "./productsSchema";
import { AppError } from "../../errors/AppErrors";

export const productRepo={
    getAll: async (prisma: PrismaClient,params:ProductQueryInput) => {
        return prisma.product.findMany({
            where: {
                isActive: params.isActive !== undefined ? params.isActive : true,
            },
            skip: (params.page - 1) * params.limit,
            take: params.limit,
            orderBy: { createdAt: 'desc'  },
            include: { images: true },
    });
    },
    create: async (prisma: PrismaClient, input: CreateProductInput) => {
        return prisma.product.create({
            data: {
                name: input.name,
                slug: input.slug,
                description: input.description,
                price: input.price,
                categoryId: input.categoryId,
                stock:{
                    create:{
                        quantity:input.stock || 0,
                        reserved:0,
                    }
                }
            },

            include: { images: true },
        });
    }
    ,
    update:async (prisma:PrismaClient,id:string,updateData:UpdateProductInput)=>{
        const existing = await prisma.product.findUnique({
            where: { id: id },
            include:{
                stock:true
            }
        });
        if (!existing) {
            throw new AppError("Product not found", 404);
        }
        const hasChanges = Object.entries(updateData).some(([key, value]) => {
        if (value === undefined) return false;

        if (key === 'stock') {
            return existing.stock?.quantity !== value;
        }
        if (key === 'reserved') {
            return existing.stock?.reserved !== value;
        }

        return existing[key as keyof typeof existing] !== value;
        });
        const { stock, reserved, ...productFields } = updateData;

        if (!hasChanges) {
            throw new AppError("No changes detected", 400);
        }
        return await prisma.product.update({
            where:{id},
            data:{
                ...productFields,
                stock:(stock !==undefined ||reserved!==undefined)?{
                    update:{
                        quantity:stock,
                        reserved:reserved
                    }
                }:undefined
            },
            include:{images:true,stock:true}
        })
    }
    ,
    get:async(prisma:PrismaClient,productId:string)=>{
        return await prisma.product.findUnique({
            where:{id:productId},
            include: { images: true,stock: true},
        })
    }
}
