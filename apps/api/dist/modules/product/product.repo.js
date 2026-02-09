"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.productRepo = void 0;
const AppErrors_1 = require("../../errors/AppErrors");
exports.productRepo = {
    getAll: async (prisma, params) => {
        return prisma.product.findMany({
            where: {
                isActive: params.isActive !== undefined ? params.isActive : true,
            },
            skip: (params.page - 1) * params.limit,
            take: params.limit,
            orderBy: { createdAt: 'desc' },
            include: { images: true },
        });
    },
    create: async (prisma, input) => {
        return prisma.product.create({
            data: {
                name: input.name,
                slug: input.slug,
                description: input.description,
                price: input.price,
                categoryId: input.categoryId,
            },
            include: { images: true },
        });
    },
    update: async (prisma, id, updateData) => {
        const existing = await prisma.product.findUnique({
            where: { id: id },
        });
        if (!existing) {
            throw new AppErrors_1.AppError("Product not found", 404);
        }
        const hasChanges = Object.entries(updateData).some(([key, value]) => existing[key] !== value);
        if (!hasChanges) {
            throw new AppErrors_1.AppError("No changes detected", 400);
        }
        return await prisma.product.update({
            where: { id },
            data: updateData,
            include: { images: true }
        });
    },
    get: async (prisma, productId) => {
        return await prisma.product.findUnique({
            where: { id: productId },
            include: { images: true },
        });
    }
};
