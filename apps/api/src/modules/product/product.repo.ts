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
                images: {  
                    create: input.images?.map((img) => ({
                        url: img.url,
                        altText: img.altText,
                        order: img.order,
                    })) || [],
                },
            },
            include: { images: true },
        });
    }
    ,
    update:async (prisma:PrismaClient,id:string,updateData:UpdateProductInput)=>{
        const existing = await prisma.product.findUnique({
            where: { id: id },
        });
        if (!existing) {
            throw new AppError("Product not found", 404);
        }
        const hasChanges = Object.entries(updateData).some(
            ([key, value]) => existing[key as keyof typeof existing] !== value
        );

        if (!hasChanges) {
            throw new AppError("No changes detected", 400);
        }
        return await prisma.product.update({
            where:{id},
            data:updateData,
            include:{images:true}
        })
    }
    ,
    get:async(prisma:PrismaClient,productId:string)=>{
        return await prisma.product.findUnique({
            where:{id:productId},
            include: { images: true },
        })
    }
}
